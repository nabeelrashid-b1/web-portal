// "use client";
// import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import { login as apiLogin, saveTokens, clearTokens, getAccessToken, LoginPayload } from "../api+/sap/auth/authService";
// import { getUserAccess, UserAccessEntry } from "../api+/sap/authorization/authorizationService";
// import { useAuthStore } from "@/stores/useAuthStore";
// import { clearPermissionsCache } from "@/lib/api/permissionsCache";
// import { clearApiResponseCache } from "@/lib/apiClient";

// interface User {
//   empId: string;
//   userName: string;
//   role: string;
//   allowedModules?: string[];
//   isSuperAdmin: boolean;
//   companyDB: string;
// }

// interface AuthContextType {
//   user: User | null;
//   accessToken: string | null;
//   isPermissionsLoading: boolean;
//   login: (userName: string, password: string, dbParams?: Partial<LoginPayload>) => Promise<void>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// const parseJwt = (token: string) => {
//   try {
//     const base64Url = token.split('.')[1];
//     const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//     const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
//       return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
//     }).join(''));
//     return JSON.parse(jsonPayload);
//   } catch (e) {
//     return null;
//   }
// };

// const buildUser = (
//   decoded: Record<string, any>,
//   access: UserAccessEntry[] | null,
//   companyDB: string,
//   overrides?: Partial<User>
// ): User => {
//   const allowedModulesClaim = decoded.AllowedModules || decoded.allowedModules || "";
//   const tokenModules = allowedModulesClaim
//     .split(',')
//     .map((id: string) => id.trim().toLowerCase())
//     .filter((id: string) => id !== "");

//   let uniqueAllowed = tokenModules;
//   if (access) {
//     const dbAllowed = access.flatMap((a) => (a.componentId ? [a.moduleId, a.componentId] : [a.moduleId]));
//     uniqueAllowed = Array.from(new Set([...dbAllowed, ...tokenModules])).map((id) => id.toLowerCase());
//   }

//   const role = decoded.role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
//   const isAdmin = role?.toLowerCase() === "admin";
//   const isSuperAdmin =
//     decoded.isSuperAdmin === "True" ||
//     decoded.issuperadmin === "True" ||
//     decoded.isSuperAdmin === true;

//   return {
//     empId: overrides?.empId || decoded.sub || decoded.nameid,
//     userName: overrides?.userName || decoded.unique_name || decoded.name || "",
//     role: overrides?.role || role || (isAdmin ? "Admin" : "User"),
//     allowedModules: uniqueAllowed,
//     isSuperAdmin: overrides?.isSuperAdmin ?? isSuperAdmin,
//     companyDB: companyDB || "SBODemoAU",
//   };
// };

// const refreshPermissions = async (
//   decoded: Record<string, any>,
//   empId: string,
//   companyDB: string,
//   overrides: Partial<User> | undefined,
//   onUpdate: (user: User) => void,
//   onLoadingChange: (loading: boolean) => void
// ) => {
//   onLoadingChange(true);
//   try {
//     const access = await getUserAccess(empId, companyDB);
//     onUpdate(buildUser(decoded, access, companyDB, overrides));
//   } catch (err) {
//     console.error("Failed to load permissions from DB", err);
//     onUpdate(buildUser(decoded, null, companyDB, overrides));
//   } finally {
//     onLoadingChange(false);
//   }
// };

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const router = useRouter();
//   const pathname = usePathname();
//   const [user, setUser] = useState<User | null>(null);
//   const [accessToken, setAccessToken] = useState<string | null>(null);
//   const [isPermissionsLoading, setIsPermissionsLoading] = useState(false);
//   const bootstrappedRef = useRef(false);
//   const loginInProgressRef = useRef(false);

//   useEffect(() => {
//     if (bootstrappedRef.current) return;
//     bootstrappedRef.current = true;

//     const token = getAccessToken();
//     if (!token) return;

//     const decoded = parseJwt(token);
//     if (!decoded) return;

//     const companyDB = decoded.CompanyDB || decoded.companyDB || "SBODemoAU";
//     const empId = decoded.sub || decoded.nameid;

//     setAccessToken(token);
//     useAuthStore.getState().startExpiryTimer(token);
//     setUser(buildUser(decoded, null, companyDB));

//     void refreshPermissions(
//       decoded,
//       empId,
//       companyDB,
//       undefined,
//       setUser,
//       setIsPermissionsLoading
//     );
//   }, []);

//   useEffect(() => {
//     const token = getAccessToken();

//     if (token && pathname === "/") {
//       router.push("/dashboard");
//     } else if (!token && pathname !== "/") {
//       router.push("/");
//     }

//     const checkToken = () => {
//       const currentToken = getAccessToken();
//       if (!currentToken && pathname !== "/") {
//         useAuthStore.getState().setSessionExpired(true);
//       }
//     };

//     const interval = setInterval(checkToken, 5000);
//     return () => clearInterval(interval);
//   }, [pathname, router]);

//   const login = async (userName: string, password: string, dbParams?: Partial<LoginPayload>) => {
//     if (loginInProgressRef.current) return;
//     loginInProgressRef.current = true;

//     try {
//       const data = await apiLogin({
//         userName,
//         password,
//         ...dbParams
//       });

//       if (!data.accessToken) {
//         throw new Error("Invalid login response from server.");
//       }

//       const decoded = parseJwt(data.accessToken);
//       if (!decoded) {
//         throw new Error("Invalid authentication token received from server.");
//       }

//       const companyDB = decoded.CompanyDB || decoded.companyDB || dbParams?.companyDB || "SBODemoAU";
//       const empId = data.user.empId || String(decoded.sub || decoded.nameid || "");
//       const overrides = {
//         empId,
//         userName: data.user.userName,
//         role: data.user.role,
//       };

//       saveTokens(data.accessToken, data.refreshToken);
//       setAccessToken(data.accessToken);
//       useAuthStore.getState().startExpiryTimer(data.accessToken);

//       const immediateUser = buildUser(decoded, null, companyDB, overrides);
//       setUser(immediateUser);
//       router.push("/dashboard");

//       void refreshPermissions(
//         decoded,
//         empId,
//         companyDB,
//         overrides,
//         setUser,
//         setIsPermissionsLoading
//       );
//     } catch (error: any) {
//       if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
//         throw new Error("Server is currently unreachable. Please ensure the API server is running.");
//       }
//       if (error.code === 'ECONNABORTED') {
//         throw new Error("Login request timed out. Please try again.");
//       }
//       throw new Error(
//         error?.response?.data?.detail ||
//         error?.response?.data?.message ||
//         error?.message ||
//         "Login failed due to an unknown error."
//       );
//     } finally {
//       loginInProgressRef.current = false;
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     setAccessToken(null);
//     setIsPermissionsLoading(false);
//     clearTokens();
//     clearPermissionsCache();
//     clearApiResponseCache();
//     useAuthStore.getState().resetSession();
//     router.push("/");
//   };

//   return (
//     <AuthContext.Provider value={{ user, accessToken, isPermissionsLoading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };





"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode, use } from "react";
import { useRouter, usePathname } from "next/navigation";
// import { login as apiLogin, saveTokens, clearTokens, getAccessToken, LoginPayload } from "../api+/sap/auth/authService";
// import { getUserAccess, UserAccessEntry } from "../api+/sap/authorization/authorizationService";
import { useAuthStore } from "@/stores/useAuthStore";
import { clearPermissionsCache } from "@/lib/api/permissionsCache";
// import { clearApiResponseCache } from "@/lib/apiClient";

import axios from "axios";
// import { useEffect } from "react";
interface User {
  empId: string;
  userName: string;
  role: string;
  allowedModules?: string[];
  isSuperAdmin: boolean;
  companyDB: string;
}

// interface AuthContextType {
//   user: User | null;
//   accessToken?: string | null;
//   isPermissionsLoading?: boolean;
//   login?: (userName: string, password: string, dbParams?: Partial<LoginPayload>) => Promise<void>;
//   logout?: () => void;
// }

const AuthContext = createContext<any | undefined>(undefined);

const parseJwt = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

// const buildUser = (
//   decoded: Record<string, any>,
//   access: UserAccessEntry[] | null,
//   companyDB: string,
//   overrides?: Partial<User>
// ): User => {
//   const allowedModulesClaim = decoded.AllowedModules || decoded.allowedModules || "";
//   const tokenModules = allowedModulesClaim
//     .split(',')
//     .map((id: string) => id.trim().toLowerCase())
//     .filter((id: string) => id !== "");

//   let uniqueAllowed = tokenModules;
//   if (access) {
//     const dbAllowed = access.flatMap((a) => (a.componentId ? [a.moduleId, a.componentId] : [a.moduleId]));
//     uniqueAllowed = Array.from(new Set([...dbAllowed, ...tokenModules])).map((id) => id.toLowerCase());
//   }

//   const role = decoded.role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
//   const isAdmin = role?.toLowerCase() === "admin";
//   const isSuperAdmin =
//     decoded.isSuperAdmin === "True" ||
//     decoded.issuperadmin === "True" ||
//     decoded.isSuperAdmin === true;

//   return {
//     empId: overrides?.empId || decoded.sub || decoded.nameid,
//     userName: overrides?.userName || decoded.unique_name || decoded.name || "",
//     role: overrides?.role || role || (isAdmin ? "Admin" : "User"),
//     allowedModules: uniqueAllowed,
//     isSuperAdmin: overrides?.isSuperAdmin ?? isSuperAdmin,
//     companyDB: companyDB || "SBODemoAU",
//   };
// };

// const refreshPermissions = async (
//   decoded: Record<string, any>,
//   empId: string,
//   companyDB: string,
//   overrides: Partial<User> | undefined,
//   onUpdate: (user: User) => void,
//   onLoadingChange: (loading: boolean) => void
// ) => {
//   onLoadingChange(true);
//   try {
//     const access = await getUserAccess(empId, companyDB);
//     onUpdate(buildUser(decoded, access, companyDB, overrides));
//   } catch (err) {
//     console.error("Failed to load permissions from DB", err);
//     onUpdate(buildUser(decoded, null, companyDB, overrides));
//   } finally {
//     onLoadingChange(false);
//   }
// };

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  // const [user, setUser] = useState<User | null>(null);
   const [user, setUser] = useState<User | null>( {
  allowedModules: [
    "6e90c734-ab74-4dcb-9d08-66c3cc21123f",
    "0421fa1f-fd91-41e7-8444-bd2c35235911",
    "39dcf313-04a4-49df-943f-866483b30538",
    "aba68f41-0e50-4624-9ae5-f917299ea8c6",
    "9ba8eab6-540c-4603-8dab-85b1641c8400",
    "4a0874bf-e293-4d45-a464-8508588e7fdc",
    "0cfd14b5-f714-4f56-b552-bca3b2fec8e6",
    "135e11d0-4f7a-4290-840c-102486b4bd78",
    "267b80a3-f1d3-4cee-ba5a-fc58b341e018",
    "b7cf9fca-1d1d-4ce5-8ae6-09a7bafd13ce",
    "52195e8a-52f7-4186-b17d-74d2dcd5c4b4",
    "396e0217-175b-44d6-af6b-d735559f886e",
    "b683b385-cdab-4677-90c0-94cdd22970d4",
    "2294ad1e-c1fd-44c0-ad1e-e1320ca7c0e7",
    "f46c594d-61ca-487d-8e20-1f9b0372931d",
    "936e68ec-77d2-410a-b15a-cb389439f12c"
  ],
  companyDB: "SBODEMOAU",
  empId: "9",
  isSuperAdmin: true,
  role: "User",
  userName: "hiba khan"
});
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isPermissionsLoading, setIsPermissionsLoading] = useState(false);
  const bootstrappedRef = useRef(false);
  const loginInProgressRef = useRef(false);







  // useEffect(() => {
  //   if (bootstrappedRef.current) return;
  //   bootstrappedRef.current = true;

  //   const token = getAccessToken();
  //   if (!token) return;

  //   const decoded = parseJwt(token);
  //   if (!decoded) return;

  //   const companyDB = decoded.CompanyDB || decoded.companyDB || "SBODemoAU";
  //   const empId = decoded.sub || decoded.nameid;

  //   setAccessToken(token);
  //   useAuthStore.getState().startExpiryTimer(token);
  //   setUser(buildUser(decoded, null, companyDB));

  //   void refreshPermissions(
  //     decoded,
  //     empId,
  //     companyDB,
  //     undefined,
  //     setUser,
  //     setIsPermissionsLoading
  //   );
  // }, []);

  // useEffect(() => {
  //   const token = getAccessToken();

  //   if (token && pathname === "/") {
  //     router.push("/dashboard");
  //   } else if (!token && pathname !== "/") {
  //     router.push("/");
  //   }

  //   const checkToken = () => {
  //     const currentToken = getAccessToken();
  //     if (!currentToken && pathname !== "/") {
  //       useAuthStore.getState().setSessionExpired(true);
  //     }
  //   };

  //   const interval = setInterval(checkToken, 5000);
  //   return () => clearInterval(interval);
  // }, [pathname, router]);

  // const login = async (userName: string, password: string, dbParams?: Partial<LoginPayload>) => {
  //   if (loginInProgressRef.current) return;
  //   loginInProgressRef.current = true;

  //   try {
  //     const data = await apiLogin({
  //       userName,
  //       password,
  //       ...dbParams
  //     });

  //     if (!data.accessToken) {
  //       throw new Error("Invalid login response from server.");
  //     }

  //     const decoded = parseJwt(data.accessToken);
  //     if (!decoded) {
  //       throw new Error("Invalid authentication token received from server.");
  //     }

  //     const companyDB = decoded.CompanyDB || decoded.companyDB || dbParams?.companyDB || "SBODemoAU";
  //     const empId = data.user.empId || String(decoded.sub || decoded.nameid || "");
  //     const overrides = {
  //       empId,
  //       userName: data.user.userName,
  //       role: data.user.role,
  //     };

  //     saveTokens(data.accessToken, data.refreshToken);
  //     setAccessToken(data.accessToken);
  //     useAuthStore.getState().startExpiryTimer(data.accessToken);

  //     const immediateUser = buildUser(decoded, null, companyDB, overrides);
  //     setUser(immediateUser);
  //     router.push("/dashboard");

  //     void refreshPermissions(
  //       decoded,
  //       empId,
  //       companyDB,
  //       overrides,
  //       setUser,
  //       setIsPermissionsLoading
  //     );
  //   } catch (error: any) {
  //     if (error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
  //       throw new Error("Server is currently unreachable. Please ensure the API server is running.");
  //     }
  //     if (error.code === 'ECONNABORTED') {
  //       throw new Error("Login request timed out. Please try again.");
  //     }
  //     throw new Error(
  //       error?.response?.data?.detail ||
  //       error?.response?.data?.message ||
  //       error?.message ||
  //       "Login failed due to an unknown error."
  //     );
  //   } finally {
  //     loginInProgressRef.current = false;
  //   }
  // };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    setIsPermissionsLoading(false);
    // clearTokens();
    clearPermissionsCache();
    // clearApiResponseCache();
    useAuthStore.getState().resetSession();
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, isPermissionsLoading, }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
