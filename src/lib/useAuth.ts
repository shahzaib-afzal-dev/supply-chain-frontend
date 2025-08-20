'use client'

import { useRouter } from 'next/navigation'
import { logout as logoutAction } from '@/store/modules/auth/slice'
import { clearUser } from '@/store/modules/user/slice'
import { useAppDispatch } from '@/store/hooks'
import { persistor } from '@/store'

export default function useAuth() {
  const dispatch = useAppDispatch()
  const router = useRouter()

  const logout = () => {
    localStorage.removeItem('token') // Remove authentication token
    dispatch(logoutAction()) // Dispatch logout action to update Redux state
    dispatch(clearUser()) // Clear user data from Redux state
    persistor.purge() // Clear persisted state
    router.replace('/') // Redirect to login page
  }

  return { logout }
}
