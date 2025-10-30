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

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  pages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface ChatMessagesResponse {
  success: boolean
  messages: Message[]
  pagination: PaginationInfo
}

export interface SendMessageResponse {
  success: boolean
  message: string
  data: Message
}

export interface GetChatMessagesParams {
  userId: string
  page?: number
  limit?: number
  sort?: 'newest' | 'oldest'
}

export interface DirectMessageParams {
  receiverId: string
  content: string
}