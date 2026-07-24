import apiClient from "@/lib/apiClient";
// import 
import axios from "axios";

export const TemperoryfetchUser = async () => {
  try {
    const res = await axios.post("http://portalapi.sapbusinessone.tech:8081/api/auth/login", {
      "Username": "8",
      "Password": "123456",
      "CompanyDB": "SBODEMOAU"
    });
    return res.data.AccessToken;
  } catch (error) {
    console.error(error);
  }
}
export const getDocumentsList = async (resourceName: string, skip = 0, top = 20): Promise<any[]> => {
   
  const token= await TemperoryfetchUser()
  const res = await apiClient.get(`api/Documents/getAll/${resourceName=='CreditMemo' ? 'CreditNotes' : 
    resourceName
  }?skip=${skip}&top=${top}`
      ,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
    return data?.value || (Array.isArray(data) ? data : []);
};
