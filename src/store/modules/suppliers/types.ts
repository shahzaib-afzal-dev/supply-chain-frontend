// Supplier API types based on the provided API response
export interface SupplierUser {
  _id: string
  name: string
  email: string
  role: string
  companyId: string
  priority: string
  twoFactorEnabled: boolean
  isVerified: boolean
  oauthProvider: string
  createdAt: string
  updatedAt: string
  language?: string
  linkedinLink?: string
  notifications?: string
  phoneNumber?: string
  position?: string
  subscription?: string
  backgroundImage?: string
  backgroundImagePublicId?: string
  profileImage?: string
  profileImagePublicId?: string
}

export interface InitiatedBy {
  _id: string
  name: string
  email: string
}

export interface Supplier {
  _id: string
  companyId: string
  companyName: string
  country: string
  state: string
  city: string
  postalCode: string
  email: string
  accountCode: string
  vendorId: string
  defaultOrderContact: string
  status: string
  notes: string
  connectedDate: string
  initiatedBy: InitiatedBy
  supplierUsers: SupplierUser[]
  createdAt: string
  updatedAt: string
  uniqueKey?: string
  priority: string
}

export interface SuppliersResponse {
  success: boolean
  message: string
  data: Supplier[]
  pagination: {
    totalSuppliers: number
    currentPage: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface GetSuppliersParams {
  page?: number
  limit?: number
  priority?: string
  status?: string
  country?: string
}
