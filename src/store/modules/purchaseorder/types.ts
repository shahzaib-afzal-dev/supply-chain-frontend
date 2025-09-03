export interface PurchaseOrder {
  _id: string;
  companyId: string;
  createdBy: string;
  buyerCompany: string;
  supplierCompany: string;
  supplierId: string;
  purchaseOrderNumber: string;
  status: string;
  logisticalStatus: string;
  orderType: string;
  createdAt: string;
  updatedAt: string;
  // Add other fields as needed from your model
}

export interface PurchaseOrderResponse {
  success: boolean;
  orders: PurchaseOrder[];
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}