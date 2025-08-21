export interface User {
  id: string
  name: string
  role: string
  email: string
  companyId?: string
  phoneNumber?: string
  linkedinLink?: string
  position?: string
  language?: string
  notifications?: string
  subscription?: string
  profileImage?: string | undefined
  backgroundImage?: string | undefined
  twoFactorEnabled?: boolean
}

export interface UserState {
  user: User | null
  users: User[]
  loading: boolean
  error: string | null
}
