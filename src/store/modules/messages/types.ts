export interface User {
  _id: string
  name: string
  email: string
  role: string
}

export interface Message {
  _id: string
  content: string
  senderId: string | User
  receiverId: string | User
  orderId: string | null
  shipmentId: string | null
  orderLineId: string | null
  type: string
  createdAt: string
}