import apiClient from "@/lib/apiClient";
import { TemperoryfetchUser } from "../sales/salesService";

export const getDocumentsList = async (resourceName: string, skip = 0, top = 20): Promise<any[]> => {

  const token = await TemperoryfetchUser()
  const res = await apiClient.get(`api/Documents/getAll/${resourceName == 'CreditMemo' ? 'CreditNotes' :
    resourceName
    }?skip=${skip}&top=${top}`
    , 
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
  return data?.value || (Array.isArray(data) ? data : []);
 
  

};
                                                                 