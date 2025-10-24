// store/modules/product/types.ts

export interface Doc {
  _id: string
  name: string
  url: string
  type:
    | 'Invoice'
    | 'Shipping'
    | 'Contract'
    | 'General'
    | 'Custom Clearance'
    | 'Design'
    | 'Sample'
    | 'Specification'
  description?: string
  publicId?: string
  size?: number
  format?: string
  originalName?: string
  fileExtension?: string
}

export interface ProductDevelopment {
  _id: string
  vendorId?: string
  vendor: string
  destinationCountry: string
  brand: string
  originalSamplesAvailable: 'Yes' | 'No' | 'Partial'
  retailOrOnline: 'Retail' | 'Online' | 'Both'
  accountable: string
  status: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  reference1: string
  reference2: string
  deadline: string
  type:
    | 'Legenda'
    | 'Priority 1'
    | 'Priority 2'
    | 'Priority 3'
    | 'Priority 4'
    | 'Priority 5'
    | 'Priority 6'
    | 'Worked out but Prices'
  description?: string
  notes?: string
  progress: number
  documents: Doc[]
  createdBy: string
  companyId: string
  createdAt: string
  updatedAt: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
  pages: number
}

export interface ProductDevelopmentStats {
  overview: {
    total: number
    pending: number
    inProgress: number
    completed: number
    onHold: number
    cancelled: number
    avgProgress: number
  }
  byType: Array<{
    _id: string
    count: number
  }>
}


export interface CreateProductDevelopmentPayload {
  vendor: string;
  destinationCountry: string;
  brand: string;
  originalSamplesAvailable: 'Yes' | 'No' | 'Partial';
  retailOrOnline: 'Retail' | 'Online' | 'Both';
  accountable: string;
  status?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
  reference1: string;
  reference2: string;
  deadline: string;
  type: 'Legenda' | 'Priority 1' | 'Priority 2' | 'Priority 3' | 'Priority 4' | 'Priority 5' | 'Priority 6' | 'Worked out but Prices';
  description?: string;
  notes?: string;
  progress?: number;
  documents?: Doc[];  // Keep optional, but we'll override in local state
  createdBy?: string;
  companyId?: string;
}


export interface AddDocumentPayload {
  document: File;
  type: 'Invoice' | 'Shipping' | 'Contract' | 'General' | 'Custom Clearance' | 'Design' | 'Sample' | 'Specification';
  name?: string;
  description?: string;
}