// import { json, LoaderFunctionArgs } from "@remix-run/node";
// import { MasterDataService } from "~/lib/sap/service_layer/masterDataService";
// export async function loader({ request  }: LoaderFunctionArgs) {
//   try {
//     //console.log("items_api loader...");
//     // get search params from the request
//     const url = new URL(request.url);
//     const searchParams = url.searchParams.get("search") || "";
//     const top = parseInt(url.searchParams.get("top") || "50", 50);
//     const skip = parseInt(url.searchParams.get("skip") || "0", 50);
//     //console.log("items_api_skip", skip);
//     //const filter = url.searchParams.get("filter") || "";
//     //const orderBy = url.searchParams.get("orderBy") || "ItemCode";
//     //const order = url.searchParams.get("order") || "asc";
//     const search = searchParams.replace(/'/g, "''"); // Escape single quote
//     //console.log("Search:", search, "Top:", top, "Skip:", skip);
//     const response = await MasterDataService.getItems(search, top, skip);
//     //console.log("Items_Remix_API_Response:", response);
//     const data = response || [];
//     return json({ data });
//   } catch (error) {
//     console.error("❌ Error fetching items lists:", error);
//     return json([]); // Return an empty array on error
//   }
// }

// 1) Create a loader at app/routes/api/sap/master-data/items.ts
// import { json } from "zod";
// import { MasterDataService } from "@/lib/sap/service_layer/masterDataService";

// export async function loader({ request }: { request: Request }) {
//   const url = new URL(request.url);
//   const top = Number(url.searchParams.get("top") || "50");
//   const skip = Number(url.searchParams.get("skip") || "0");
//   const search = url.searchParams.get("search") || "";

//   const items = await MasterDataService.getItems({ top, skip, search });
//   return json({ items });
// }

import apiClient, { cachedGet } from "@/lib/apiClient";
import { Item } from "@/types/sales/Item.type";
import axios from "axios";

export const getItemsList = async (search = "", skip = 0, top = 10): Promise<Item[]> => {
  // let  data = await cachedGet<any[]>(`api/Master/GetItems`, {
  //   let  data = await cachedGet<any[]>(`api/Master/GetItems`, {
  //   params: { search, skip, top },
  //   timeout: 12000,
  // });

  // let data = await axios.get<any[]>(`api/Master/GetItems`, {
  //   params: { search, skip, top },
  //   timeout: 12000,
  // }); ;
let data=[
  {
    "ItemCode": "A00001",
    "ItemName": "J.B. Officeprint 1420",
    "GroupName": "J.B. Printers",
    "VatGourpSa": "S1",
    "UgpEntry": -1,
    "SUoMEntry": 0,
    "OnHand": 483.165,
    "DefaultWhse": null,
    "ManSerNum": "N",
    "ManBtchNum": "N",
    "SellItem": "Y",
    "VatGroupPu": "P1",
    "PrchseItem": "Y",
    "UoM": "Manual",
    "Prices": [
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      },
      {
        "PriceList": 1,
        "PriceAmount": 500
      }
    ],
    "MeasureUnit": null,
    "QtyInWhs": [
      {
        "Qty": 26,
        "WarehouseCode": "02"
      },
      {
        "Qty": 0,
        "WarehouseCode": "03"
      },
      {
        "Qty": 1,
        "WarehouseCode": "04"
      },
      {
        "Qty": -496.835,
        "WarehouseCode": "10"
      },
      {
        "Qty": 0,
        "WarehouseCode": "FG-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "MAIN-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "RM-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-COLD"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-FG"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-PKG"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-QC"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-REJ"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-RM"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-WIP"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-AKH-1"
      },
      {
        "Qty": 951,
        "WarehouseCode": "01"
      },
      {
        "Qty": 2,
        "WarehouseCode": "05"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-AKH-S"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-RUH-1"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-JED-1"
      }
    ]
  },
  {
    "ItemCode": "A00003",
    "ItemName": "J.B. Officeprint 1186",
    "GroupName": "J.B. Printers",
    "VatGourpSa": "S1",
    "UgpEntry": -1,
    "SUoMEntry": 0,
    "OnHand": 1155,
    "DefaultWhse": null,
    "ManSerNum": "N",
    "ManBtchNum": "N",
    "SellItem": "Y",
    "VatGroupPu": "P1",
    "PrchseItem": "Y",
    "UoM": "Manual",
    "Prices": [
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      },
      {
        "PriceList": 1,
        "PriceAmount": 375
      }
    ],
    "MeasureUnit": null,
    "QtyInWhs": [
      {
        "Qty": 1104.5,
        "WarehouseCode": "01"
      },
      {
        "Qty": 26,
        "WarehouseCode": "02"
      },
      {
        "Qty": 0,
        "WarehouseCode": "03"
      },
      {
        "Qty": 2,
        "WarehouseCode": "04"
      },
      {
        "Qty": 11.5,
        "WarehouseCode": "05"
      },
      {
        "Qty": 11,
        "WarehouseCode": "10"
      },
      {
        "Qty": 0,
        "WarehouseCode": "FG-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "MAIN-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "RM-WH"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-COLD"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-FG"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-PKG"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-QC"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-REJ"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-RM"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-WIP"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-AKH-1"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-AKH-S"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-RUH-1"
      },
      {
        "Qty": 0,
        "WarehouseCode": "WH-JED-1"
      }
    ]
  }
] as any


  return Array.isArray(data) ? data : [];
};