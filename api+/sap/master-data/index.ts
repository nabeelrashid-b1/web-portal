
import apiClient from "@/lib/apiClient";
import axios from "axios";

export const getDocumentUDFs = async (tableName: string): Promise<any[]> => {

    // const res = await apiClient.get(`api/Master/GetDocumentUDFs?tableName=${tableName}`);

//    const res=  await axios.get(`api/Master/GetDocumentUDFs?tableName=${tableName}`)
   const res={data: 
	[
		{
			"Name" : "FBRInvoiceNumber",
			"Type" : "db_Alpha",
			"Size" : 200,
			"Description" : "FBR Invoice Number",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 0,
			"EditSize" : 200,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "FBRScenarioId",
			"Type" : "db_Alpha",
			"Size" : 20,
			"Description" : "FBR Scenario ID",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 9,
			"EditSize" : 20,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : 
			[
				{
					"Value" : "SN001",
					"Description" : "SN001"
				},
				{
					"Value" : "SN002",
					"Description" : "SN002"
				}
			]
		},
		{
			"Name" : "PM",
			"Type" : "db_Alpha",
			"Size" : 20,
			"Description" : "Project Manager",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 4,
			"EditSize" : 20,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "PD",
			"Type" : "db_Alpha",
			"Size" : 20,
			"Description" : "Project Director",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 5,
			"EditSize" : 20,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "NTNRegistered",
			"Type" : "db_Alpha",
			"Size" : 15,
			"Description" : "NTNRegistered",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 8,
			"EditSize" : 15,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "PMN",
			"Type" : "db_Alpha",
			"Size" : 30,
			"Description" : "Project Manager name",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 6,
			"EditSize" : 30,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "PDN",
			"Type" : "db_Alpha",
			"Size" : 30,
			"Description" : "Project Director Name",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 7,
			"EditSize" : 30,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "Refresher",
			"Type" : "db_Alpha",
			"Size" : 2,
			"Description" : "Refresher",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : "N",
			"TableName" : "ODLN",
			"FieldID" : 10,
			"EditSize" : 2,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : 
			[
				{
					"Value" : "Y",
					"Description" : "Yes"
				},
				{
					"Value" : "N",
					"Description" : "No"
				}
			]
		},
		{
			"Name" : "NTNProvince",
			"Type" : "db_Alpha",
			"Size" : 50,
			"Description" : "NTNProvince",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 11,
			"EditSize" : 50,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "IsBulk",
			"Type" : "db_Alpha",
			"Size" : 1,
			"Description" : "Is Bulk",
			"SubType" : "st_Checkbox",
			"LinkedTable" : null,
			"DefaultValue" : "N",
			"TableName" : "ODLN",
			"FieldID" : 12,
			"EditSize" : 1,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		},
		{
			"Name" : "IsFBRPosting",
			"Type" : "db_Alpha",
			"Size" : 5,
			"Description" : "Is FBR Posting",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 13,
			"EditSize" : 5,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : 
			[
				{
					"Value" : "0",
					"Description" : "0"
				},
				{
					"Value" : "1",
					"Description" : "1"
				}
			]
		},
		{
			"Name" : "DeliveryAddress",
			"Type" : "db_Memo",
			"Size" : 8,
			"Description" : "Delivery Address",
			"SubType" : "st_None",
			"LinkedTable" : null,
			"DefaultValue" : null,
			"TableName" : "ODLN",
			"FieldID" : 14,
			"EditSize" : 10,
			"Mandatory" : "tNO",
			"LinkedUDO" : null,
			"LinkedSystemObject" : null,
			"ValidValuesMD" : []
		}
	]
}
    // import 

    return res.data;
};
