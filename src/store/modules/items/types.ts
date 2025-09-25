// src/store/modules/items/types.ts

export interface Material {
  MATNR: string
  LAEDA: string
  LVORM: string
  MTART: string
  MATKL: string
  BISMT: string
  MEINS: string
  BRGEW: number
  NTGEW: number
  GEWEI: string
  VOLUM: number
  VOLEH: string
  GROES: string
  EAN11: string
  XCHPF: string
  LAENG: number
  BREIT: number
  HOEHE: number | null
  MEABM: string
  MSTAE: string
  MSTAV: string
  MSTDE: string
  MSTDV: string
  PROD_ID: string
}

export interface Attributes {
  [key: string]: {
    value1: string
    value2: string
    value3: string
  }
  EDI_DC40: {
    value1: string
    value2: string
    value3: string
  }
  E1LFA1M: {
    value1: string
    value2: string
    value3: string
  }
  E1LFA1M_E1LFB1M: {
    value1: string
    value2: string
    value3: string
  }
  E1LFA1M_E1LFM1M: {
    value1: string
    value2: string
    value3: string
  }
  E1LFA1M_E1LFASM: {
    value1: string
    value2: string
    value3: string
  }
  E1LFA1M_E1LFBKM: {
    value1: string
    value2: string
    value3: string
  }
}

export interface Supplier {
  KUNNR: string
  LIFNR: string
  KTOKD: string
  LAND1: string
  NAME1: string
  NAME2: string
  ORT01: string
  PSTLZ: string
  REGIO: string
  STRAS: string
  STCEG: string
  STKZN: string
  AUFSD: string
  LIFSD: string
  TELF1: string
  TELF2: string
}

export interface MaterialItem {
  _id: string
  itemNumber: string
  type: 'Material'
  name: string
  category: string
  brand: string
  unitOfMeasure: string
  countryOfOrigin: string
  netWeight: number
  weightUnit: string
  material: Material
  SYS_ACTIVE: string
  SYS_USER: string
  SYS_HANDLER: string
  SYS_DTINS: string
  SYS_DTUPD: string
  status: 'Not Completed' | 'Completed' | string
  itemStatus: ItemStatus
  createdAt: string
  column?: string // Added for board compatibility
}

export interface AttributesItem {
  _id: string
  itemNumber: string
  type: 'Attributes'
  createdAt: string
  attributes: Attributes
  status: 'Not Completed' | 'Completed' | string
  itemStatus: ItemStatus
  column?: string // Added
}

export interface SupplierItem {
  _id: string
  itemNumber: string
  type: 'Supplier'
  supplier: Supplier
  SYS_ACTIVE: string
  SYS_HANDLER: string
  SYS_DTINS: string
  status: 'Not Completed' | 'Completed' | string
  itemStatus: ItemStatus
  createdAt: string
  column?: string // Added
}

export type Item = MaterialItem | AttributesItem | SupplierItem

export interface CreateMaterialPayload {
  itemNumber: string
  name: string
  category: string
  brand: string
  unitOfMeasure: string
  countryOfOrigin: string
  netWeight: number
  weightUnit: string
  material: Material
  SYS_ACTIVE: string
  SYS_USER: string
  SYS_HANDLER: string
  SYS_DTINS: string
  SYS_DTUPD: string
  status: string
  itemStatus: string
}

export interface CreateAttributesPayload {
  itemNumber: string
  attributes: Attributes
  status: string
  itemStatus: string
}

export interface CreateSupplierPayload {
  itemNumber: string
  supplier: Supplier
  SYS_ACTIVE: string
  SYS_HANDLER: string
  SYS_DTINS: string
  status: string
  itemStatus: string
}

export type UpdateItemPayload =
  | Partial<MaterialItem>
  | Partial<AttributesItem>
  | Partial<SupplierItem>

export interface CreateResponse {
  success: boolean
  message: string
  item: Item
}

export type ItemStatus = 'pending' | 'Under Approval' | 'Processed' | string
