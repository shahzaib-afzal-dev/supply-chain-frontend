'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Mail, Phone, MapPin, Facebook, Twitter } from 'lucide-react'

export interface UserDetailModalProps {
  isOpen: boolean
  onClose: () => void
  user: {
    id: string
    name: string
    lastName: string
    email: string
    position: string
    role?: string
    date: string
    profileImage?: string
    phoneNumber?: string
    address?: string
    facebook?: string
    personalPhone?: string
  } | null
}

export default function UserDetailModal({ isOpen, onClose, user }: UserDetailModalProps) {
  const [isEmailSending, setIsEmailSending] = useState(false)

  const handleSendEmail = async () => {
    if (!user?.email) return

    setIsEmailSending(true)
    try {
      // Simulate email sending
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Here you would typically open the user's email client or send an email
      window.open(`mailto:${user.email}`, '_blank')
    } catch (error) {
      console.error('Failed to send email:', error)
    } finally {
      setIsEmailSending(false)
    }
  }

  if (!user) return null

  const fullName = `${user.name} ${user.lastName}`.trim()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Dimming overlay with blur effect */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-[#012F53] px-6 py-4">
          <h2 className="text-lg font-medium text-white text-left">
            User Detail
          </h2>
        </div>

        {/* Content */}
        <div className="bg-white p-6">
          <div className="flex">
            {/* Left Section - Profile */}
            <div className="flex flex-col items-center text-center flex-shrink-0 w-48 pr-6 relative">
              {/* Profile Picture */}
              <div className="mb-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage
                    src={user.profileImage || `https://avatar.iran.liara.run/public/3${user.id}`}
                    alt={fullName}
                    className="object-cover"
                  />
                  <AvatarFallback className="bg-[#012F53] text-white text-2xl">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Name */}
              <h2 className="text-xl font-bold text-[#012F53] mb-1">
                {fullName}
              </h2>

              {/* Job Title */}
              <p className="text-xs text-gray-600 mb-1">
                {user.position || 'N/A'}
              </p>

              {/* Membership Date */}
              <p className="text-xs text-gray-600 mb-4">
                Member since {user.date || 'N/A'}
              </p>

              {/* Send Email Button */}
              <Button
                onClick={handleSendEmail}
                disabled={isEmailSending}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-full text-xs mb-4"
              >
                {isEmailSending ? 'Sending...' : 'Send Email'}
              </Button>

              {/* Social Media Icons */}
              <div className="flex gap-3">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors">
                  <Facebook className="h-4 w-4 text-gray-600" />
                </div>
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors">
                  <div className="h-4 w-4 bg-gray-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">G</span>
                  </div>
                </div>
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors">
                  <Twitter className="h-4 w-4 text-gray-600" />
                </div>
              </div>

              {/* Right-side separator for left section with fade effect */}
              <div className="absolute right-0 top-0 bottom-0 w-px">
                <div className="h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
              </div>
            </div>

            {/* Main Vertical Separator with fade effect */}
            <div className="w-px mx-4">
              <div className="h-full bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
            </div>

            {/* Right Section - Information */}
            <div className="flex-1 pl-4">
              {/* Official Information */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#012F53] mb-4">
                  Official Information
                </h3>

                <div className="flex flex-row gap-8">
                  {/* Email */}
                  <div className="flex items-start gap-2 min-w-[140px]">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <Mail className="h-4 w-4 text-[#012F53]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#012F53]">Email</span>
                      <p className="text-xs text-gray-600">{user.email || ''}</p>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex items-start gap-2 min-w-[140px]">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <Phone className="h-4 w-4 text-[#012F53]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#012F53]">Phone Number</span>
                      <p className="text-xs text-gray-600">{user.phoneNumber || ''}</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-2 min-w-[140px]">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <MapPin className="h-4 w-4 text-[#012F53]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#012F53]">Address</span>
                      <p className="text-xs text-gray-600">{user.address || ''}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-bold text-[#012F53] mb-4">
                  Personal Information
                </h3>

                <div className="flex flex-row gap-8">
                  {/* Facebook */}
                  <div className="flex items-start gap-2 min-w-[140px]">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <Facebook className="h-4 w-4 text-[#012F53]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#012F53]">Facebook</span>
                      <p className="text-xs text-gray-600">{user.facebook || ''}</p>
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="flex items-start gap-2 min-w-[140px]">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                      <Phone className="h-4 w-4 text-[#012F53]" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#012F53]">Phone Number</span>
                      <p className="text-xs text-gray-600">{user.personalPhone || ''}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}