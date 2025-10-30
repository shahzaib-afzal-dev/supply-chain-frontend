import { PurchaseOrder } from "../purchaseorder/types"

export interface ShipmentItem {
  itemId: string
  quantity: number
  description: string
  _id: string
}

export interface ShipmentDocument {
  name: string
  url?: string
  type: 'Invoice' | 'Shipping' | 'Contract' | 'General' | 'Custom Clearance'
  description?: string
  publicId?: string
  size?: number
  format?: string
  originalName?: string
  fileExtension?: string
  _id?: string
  file?: File 
  date?: string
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
  type?: 'Ocean' | 'Rail' | 'Air' | 'LCL' | 'Road'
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
  isFavorite?: boolean
  reference1?: string
  reference2?: string
  brand?: string
  brandCountry?: string
  productionStage?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  approvalPending?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  productionOnTime?: string
  productionDelayed?: string
  expectedProductionReadyDate?: string
  reasonDelay?: string
  marketingPictures?: string[]
  samplesDispatchReport?: string
  inspectionReport?: string
  cbmSheet?: string
  googleDriveLinkETDProduction?: string
  googleDriveLinkDocuments?: string
  seaFreight?: number
  deposit?: number
  balanceValue?: number
  originalValue?: number
  paymentTerm?: string
  maturityDate?: string
  paymentReceived?: 'Received' | 'Not Received'
  etd?: string
  eta?: string
  daysETA?: number
  transitTime?: number
  departurePort?: string
  destinationPort?: string
  trackingLink?: string
  shippingLine?: string
  telexArranged?: boolean
  containerNumber?: string
  vessel?: string
  updatedInERP?: boolean
  scheduledForDelivery?: boolean
  deliveredForStorage?: boolean
  deliveredOrHandedOverFinalDestination?: boolean
  deliveryScheduleFinalDestinationDate?: string
  deliveryScheduleFinalDestinationTime?: string
  deliveryScheduleStorageDate?: string
  deliveryScheduleStorageTime?: string
  packingslipMade?: boolean
  destinationPaymentReceived?: boolean
  invoiceNumber?: string
  bcProcessed?: boolean
  createdAt?: string
  updatedAt?: string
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
  type?: 'Ocean' | 'Rail' | 'Air' | 'LCL' | 'Road'
  blNumber?: string
  airWaybill?: string
  numberOfPieces?: number
  forwarder?: string
  cargo?: string
  cbm?: number
  items: Omit<ShipmentItem, '_id'>[]
  documents?: Omit<ShipmentDocument, '_id'>[]
  isFavorite?: boolean
  reference1?: string
  reference2?: string
  brand?: string
  brandCountry?: string
  productionStage?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  approvalPending?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  productionOnTime?: string
  productionDelayed?: string
  expectedProductionReadyDate?: string
  reasonDelay?: string
  marketingPictures?: string[]
  samplesDispatchReport?: string
  inspectionReport?: string
  cbmSheet?: string
  googleDriveLinkETDProduction?: string
  googleDriveLinkDocuments?: string
  seaFreight?: number
  deposit?: number
  balanceValue?: number
  originalValue?: number
  paymentTerm?: string
  maturityDate?: string
  paymentReceived?: 'Received' | 'Not Received'
  etd?: string
  eta?: string
  daysETA?: number
  transitTime?: number
  departurePort?: string
  destinationPort?: string
  trackingLink?: string
  shippingLine?: string
  telexArranged?: boolean
  containerNumber?: string
  vessel?: string
  updatedInERP?: boolean
  scheduledForDelivery?: boolean
  deliveredForStorage?: boolean
  deliveredOrHandedOverFinalDestination?: boolean
  deliveryScheduleFinalDestinationDate?: string
  deliveryScheduleFinalDestinationTime?: string
  deliveryScheduleStorageDate?: string
  deliveryScheduleStorageTime?: string
  packingslipMade?: boolean
  destinationPaymentReceived?: boolean
  invoiceNumber?: string
  bcProcessed?: boolean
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
  type?: 'Ocean' | 'Rail' | 'Air' | 'LCL' | 'Road'
  blNumber?: string
  airWaybill?: string
  numberOfPieces?: number
  forwarder?: string
  cargo?: string
  cbm?: number
  items?: Omit<ShipmentItem, '_id'>[]
  documents?: Omit<ShipmentDocument, '_id'>[]
  isFavorite?: boolean
  reference1?: string
  reference2?: string
  brand?: string
  brandCountry?: string
  productionStage?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  approvalPending?: 'Pending' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled'
  productionOnTime?: string
  productionDelayed?: string
  expectedProductionReadyDate?: string
  reasonDelay?: string
  marketingPictures?: string[]
  samplesDispatchReport?: string
  inspectionReport?: string
  cbmSheet?: string
  googleDriveLinkETDProduction?: string
  googleDriveLinkDocuments?: string
  seaFreight?: number
  deposit?: number
  balanceValue?: number
  originalValue?: number
  paymentTerm?: string
  maturityDate?: string
  paymentReceived?: 'Received' | 'Not Received'
  etd?: string
  eta?: string
  daysETA?: number
  transitTime?: number
  departurePort?: string
  destinationPort?: string
  trackingLink?: string
  shippingLine?: string
  telexArranged?: boolean
  containerNumber?: string
  vessel?: string
  updatedInERP?: boolean
  scheduledForDelivery?: boolean
  deliveredForStorage?: boolean
  deliveredOrHandedOverFinalDestination?: boolean
  deliveryScheduleFinalDestinationDate?: string
  deliveryScheduleFinalDestinationTime?: string
  deliveryScheduleStorageDate?: string
  deliveryScheduleStorageTime?: string
  packingslipMade?: boolean
  destinationPaymentReceived?: boolean
  invoiceNumber?: string
  bcProcessed?: boolean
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

export interface Container {
  _id: string
  containerNumber: string
  containerType: string
  sealNumber: string
  weight: number
  volume: number
  status: string
  atd: string
  pol: string
  eta: string
  pod: string
  lastUpdate: string
}

export interface ContainersResponse {
  success: boolean
  containers: Container[]
}