"use client"

import { useState, useRef, type ChangeEvent } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Camera } from "lucide-react"
import backgroundsvg from '@/assets/dashboard/profile/background.svg'
import usersvg from '@/assets/dashboard/profile/user.svg'

export default function ProfileBanner() {
  const [profileImage, setProfileImage] = useState<string>(usersvg)
  const [coverImage, setCoverImage] = useState<string>(backgroundsvg)
  const [name] = useState<string>("Stephan Pieters")
  const [isEditing, setIsEditing] = useState<boolean>(false)

  const profileInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)

  const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setProfileImage(imageUrl)
    }
  }

  const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setCoverImage(imageUrl)
    }
  }

  const handleSaveChanges = () => {
    setIsEditing(false)
    // Here you would typically upload the images to a server
    // and save the changes to a database
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Optionally reset to previous images if needed
  }

  return (
    <div className="w-full max-w-full mx-auto rounded-3xl overflow-hidden shadow-md">
      {/* Cover Image Section */}
      <div className="relative h-60 w-full">
        <Image src={coverImage || "/placeholder.svg"} alt="Cover Image" fill className="object-cover" priority />

        {/* Overlay text */}
        {/* <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-10">
          <h1 className="text-4xl md:text-5xl font-thin tracking-wider">Banner Template</h1>
          <p className="text-sm md:text-base tracking-wide mt-1">Lorem ipsum dolor</p>
        </div> */}

        {/* Edit Cover Button */}
        {isEditing ? (
          <Button
            variant="secondary"
            size="sm"
            className="absolute top-4 right-4 bg-gray-700/70 hover:bg-gray-600/70 text-white"
            onClick={() => coverInputRef.current?.click()}
          >
            <Camera className="h-4 w-4 mr-1" />
            Change Cover
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            className="absolute bottom-4 right-4 bg-gray-700/70 hover:bg-gray-600/70 text-white"
            onClick={() => setIsEditing(true)}
          >
            Edit Cover
          </Button>
        )}

        <input type="file" ref={coverInputRef} onChange={handleCoverImageChange} className="hidden" accept="image/*" />
      </div>

      {/* Profile Section */}
      <div className="bg-purple-50 px-6 py-6 relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-center">
          {/* Profile Image */}
          <div className="relative -mt-16 sm:-mt-20">
            <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full overflow-hidden border-4 border-white relative">
              <Image src={profileImage || "/placeholder.svg"} alt="Profile Image" fill className="object-cover" />

              {isEditing && (
                <button
                  className="absolute inset-0 bg-black/30 flex items-center justify-center text-white"
                  onClick={() => profileInputRef.current?.click()}
                >
                  <Camera className="h-6 w-6" />
                </button>
              )}
            </div>
            <input
              type="file"
              ref={profileInputRef}
              onChange={handleProfileImageChange}
              className="hidden"
              accept="image/*"
            />
          </div>

          {/* Profile Info */}
          <div className="mt-4 sm:mt-0 sm:ml-6">
            <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
            {isEditing ? (
              <button
                className="text-sm text-purple-600 hover:text-purple-800"
                onClick={() => profileInputRef.current?.click()}
              >
                Change Your Profile Photo
              </button>
            ) : (
              <p className="text-sm text-gray-600">Change Your Profile Photo</p>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="ml-auto mt-4 sm:mt-0 flex gap-2">
              <Button variant="default" className="bg-blue-900 hover:bg-blue-950" onClick={handleSaveChanges}>
                Save Changes
              </Button>
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
