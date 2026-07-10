import apiClient from "@/lib/apiClient";
import axios from "axios";

export interface FreightType {
  Code?: string;
  Name?: string;
  // Adjust based on actual API response
  [key: string]: any;
}

export interface FreightWithCharges {
  Code?: string;
  Name?: string;
  Category?: string;
  [key: string]: any;
}

export interface VatGroup {
  Code?: string;
  Name?: string;
  [key: string]: any;
}

export const getFreightTypes = async (): Promise<any[]> => {
  try {
    // const res = await apiClient.get(`api/Master/GetFrieghtTypes`);
    //  const res :any=  axios.get(`api/Master/GetFrieghtTypes`); 
    const res = {
      data: [
        {
          ExpnsCode: 1,
          ExpnsName: "Freight",
          VatGroupI: "S1",
          VatGroupO: "P1",
        },
        {
          ExpnsCode: 2,
          ExpnsName: "Insurance",
          VatGroupI: "S1",
          VatGroupO: "P1",
        },
      ],
    } as any;

    const data = res.data?.value || res.data;

    console.log(data);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching freight types:", error);
    return [];
  }
};

export const fetchFreightWithCharges = async (category: string = ""): Promise<any[]> => {
  try {
    // const res = await apiClient.get(`api/Master/FetchFreightWithCharges`, {
    //   params: { category }
    // });
    const res: any = {
      data: [
        {
          "Code": "GST-EO",
          "Name": "NZ GST - Exempt",
          "Rate": 0,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "GSTO",
          "Name": "NZ GST - Output",
          "Rate": 12.5,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "GST-ZRO",
          "Name": "NZ GST - Zero Rated",
          "Rate": 0,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "S2",
          "Name": "AU Sales - GST Exempt/GST Free",
          "Rate": 0,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "SE",
          "Name": "AU Sales - Export Supplies",
          "Rate": 0,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "SR",
          "Name": "Output VAT",
          "Rate": 15,
          "Category": "O",
          "Inactive": "N"
        },
        {
          "Code": "S1",
          "Name": "Output Vat",
          "Rate": 15,
          "Category": "O",
          "Inactive": "N"
        }
      ]
    }
    const data = res.data?.value || res.data;
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching freight with charges:", error);
    return [];
  }
};
