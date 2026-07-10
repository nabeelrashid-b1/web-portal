// // 1) Create a loader at app/routes/api/sap/master-data/business-partners.ts
// import { json } from "zod"; 
// import { MasterDataService } from "@/lib/sap/service_layer/masterDataService"; 

// export async function loader({ request }: { request: Request }) {
//   try {
//     const url = new URL(request.url);
//     const top = Number(url.searchParams.get("top") || "50");
//     const skip = Number(url.searchParams.get("skip") || "0");
//     const search = url.searchParams.get("search") || "";
//     console.log("Fetching business partners with params:", {
//       top,
//       skip,
//       search,
//     });
//     const businessPartners = await MasterDataService.getCustomers({
//       top,
//       skip,
//       search,
//     });
//     return json({ businessPartners });
//   } catch (error) {
//     console.error("❌ Error fetching business partners:", error);
//     return json({ businessPartners: [] }); // Return an empty array on error
//   }
// }
import { cachedGet } from "@/lib/apiClient";
import { BusinessPartner } from "@/types/sales/businessPartner.type";
import axios from "axios";

export const getCustomers = async (search = "", skip = 0, top = 20, cardType = ""): Promise<BusinessPartner[]> => {
  // let data = await cachedGet<any[]>(`api/Master/GetCustomers`, {
  //   params: { search, skip, top, cardType },
  //   timeout: 12000,
  // });



  //   let data = await axios.get<any[]>(`api/Master/GetCustomers`, {
  //   params: { search, skip, top, cardType },
  //   timeout: 12000,
  // });

  let  data= [
  {
    "CardCode": "C-D-001",
    "CardName": "Vision Care Distributor",
    "CardType": "C",
    "Balance": 23600,
    "PriceListNum": 1,
    "Currency": "AUD"
  },
  {
    "CardCode": "C-D-002",
    "CardName": "Karachi Pharma Distributor",
    "CardType": "C",
    "Balance": 118000,
    "PriceListNum": 1,
    "Currency": "AUD"
  },
  {
    "CardCode": "C-H-001",
    "CardName": "Al-Shifa Hospital",
    "CardType": "C",
    "Balance": 14750,
    "PriceListNum": 1,
    "Currency": "AUD"
  },
  {
    "CardCode": "C001",
    "CardName": "Carrefour",
    "CardType": "C",
    "Balance": -285506.58,
    "PriceListNum": 1,
    "Currency": "##"
  },
  {
    "CardCode": "C001-B44",
    "CardName": "A.G.Moosa & Co",
    "CardType": "C",
    "Balance": 0,
    "PriceListNum": 1,
    "Currency": "AUD"
  }
] as any





  
  return Array.isArray(data) ? data : [];
};
