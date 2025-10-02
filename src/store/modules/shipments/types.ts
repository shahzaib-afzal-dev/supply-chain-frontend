import { PurchaseOrder } from "../purchaseorder/types"
export interface ShipmentItem {
  itemId: string
  quantity: number
  description: string
  _id: string
}

export interface ShipmentDocument {
  name: string
  url: string
  type: 'Invoice' | 'Shipping' | 'Contract' | 'General' | 'Custom Clearance'
  description?: string
  publicId?: string
  size?: number
  format?: string
  originalName?: string
  fileExtension?: string
  _id?: string
  file?: File // NEW: Optional File for upload
}

export interface ShipmentHistory {
  status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled'
  changedAt: string
  _id?: string
}

export interface Shipment {
  _id: string
  purchaseOrder: PurchaseOrder
  lineId: string
  shipmentNumber: string
  departureFrom: string
  dispatchedAt: string
  nextDestination: string
  finalDestination: string
  scheduledDeliveryDate: string
  process: string
  status: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled'
  carrier?: string
  type?: string
  blNumber?: string
  airWaybill?: string
  numberOfPieces?: number
  forwarder?: string
  cargo?: string
  cbm?: number
  items: ShipmentItem[]
  documents: ShipmentDocument[]
  history: ShipmentHistory[]
  __v: number
}

export interface CreateShipmentPayload {
  purchaseOrder: string
  lineId: string
  shipmentNumber: string
  departureFrom: string
  dispatchedAt: string
  nextDestination: string
  finalDestination: string
  scheduledDeliveryDate: string
  process: string
  carrier?: string
  type?: string
  blNumber?: string
  airWaybill?: string
  numberOfPieces?: number
  forwarder?: string
  cargo?: string
  cbm?: number
  items: Omit<ShipmentItem, '_id'>[]
  documents?: Omit<ShipmentDocument, '_id'>[] // Updated to use new ShipmentDocument
}

export interface UpdateShipmentPayload {
  purchaseOrder?: string
  lineId?: string
  shipmentNumber?: string
  departureFrom?: string
  dispatchedAt?: string
  nextDestination?: string
  finalDestination?: string
  scheduledDeliveryDate?: string
  process?: string
  status?: 'Pending' | 'In Transit' | 'Delivered' | 'Cancelled'
  carrier?: string
  type?: string
  blNumber?: string
  airWaybill?: string
  numberOfPieces?: number
  forwarder?: string
  cargo?: string
  cbm?: number
  items?: Omit<ShipmentItem, '_id'>[]
  documents?: Omit<ShipmentDocument, '_id'>[]
}

export interface GetShipmentsParams {
  status?: 'pending' | 'in_transit' | 'delivered' | 'cancelled'
  carrier?: string
  page?: number
  limit?: number
}

export interface CreateShipmentResponse {
  success: boolean
  message: string
  shipment: Shipment
  _id?: string
  id?: string
}

export interface PaginationInfo {
  totalItems: number
  currentPage: number
  totalPages: number
  itemsPerPage: number
}