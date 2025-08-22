'use client'

import { useState, useEffect, useRef, type ChangeEvent } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Camera } from 'lucide-react'
import backgroundsvg from '@/assets/dashboard/profile/background.svg'
import usersvg from '@/assets/dashboard/profile/user.svg'
// Add these imports at the top
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import {
  updateProfileAsync,
  deleteProfileImageAsync
} from '@/store/modules/user/thunks'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
// import dynamic from 'next/dynamic'
// // import { update } from 'lodash'

// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function ProfileBanner() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)
  // const [profileImage, setProfileImage] = useState<string>(usersvg)
  // const [coverImage, setCoverImage] = useState<string>(backgroundsvg)
  // const [name] = useState<string>("Stephan Pieters")
  const [isEditing, setIsEditing] = useState<boolean>(false)

  const profileInputRef = useRef<HTMLInputElement>(null)
  const coverInputRef = useRef<HTMLInputElement>(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [imageTypeToDelete, setImageTypeToDelete] = useState<
    'profileImage' | 'backgroundImage' | null
  >(null)
  const [deleting, setDeleting] = useState(false)

  const [profileImage, setProfileImage] = useState<string>(
    user?.profileImage || usersvg
  )
  const [coverImage, setCoverImage] = useState<string>(
    user?.backgroundImage || backgroundsvg
  )
  const [name] = useState<string>(user?.name || 'Stephan Pieters')
  const [isSaving, setIsSaving] = useState(false)

  // Track files separately from preview URLs
  const [selectedProfileFile, setSelectedProfileFile] = useState<File | null>(
    null
  )
  const [selectedCoverFile, setSelectedCoverFile] = useState<File | null>(null)

  const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate image type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file (JPG, PNG, etc.)')
        return
      }
      setSelectedProfileFile(file)
      setProfileImage(URL.createObjectURL(file))
    }
  }

  useEffect(() => {
    if (!selectedProfileFile) {
      setProfileImage(user?.profileImage || usersvg)
    }
    if (!selectedCoverFile) {
      setCoverImage(user?.backgroundImage || backgroundsvg)
    }
  }, [user, selectedProfileFile, selectedCoverFile])

  const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate image type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file (JPG, PNG, etc.)')
        return
      }
      setSelectedCoverFile(file)
      setCoverImage(URL.createObjectURL(file))
    }
  }

  const handleSaveChanges = async () => {
    if (!user?.id || isSaving) return
    setIsSaving(true)
    // if (!user?.id) return;

    const formData = new FormData()
    if (selectedProfileFile) {
      formData.append('profileImage', selectedProfileFile)
    }
    if (selectedCoverFile) {
      formData.append('backgroundImage', selectedCoverFile)
    }

    try {
      const result = await dispatch(
        updateProfileAsync({
          id: user.id,
          formData
        })
      )

      if (updateProfileAsync.fulfilled.match(result)) {
        toast.success('Profile updated successfully!', {
          autoClose: 3000,
          position: 'top-right'
        })
        setIsEditing(false)
      } else setIsEditing(false)
    } catch (error) {
      console.error('Failed to update profile:', error)
      toast.error('Failed to update profile. Please try again.', {
        autoClose: 3000,
        position: 'top-right'
      })
    } finally {
      // setIsSaving(false)
      setIsSaving(false)
      setSelectedProfileFile(null)
      setSelectedCoverFile(null)
      // Reset selected files after saving
      // setSelectedProfileFile(null);
      // setSelectedCoverFile(null);
    }
  }

  const handleCancel = () => {
    // Reset to original user images
    setProfileImage(user?.profileImage || usersvg)
    setCoverImage(user?.backgroundImage || backgroundsvg)
    setSelectedProfileFile(null)
    setSelectedCoverFile(null)
    setIsEditing(false)
  }

  // const handleDeleteImage = async (
  //   imageType: 'profileImage' | 'backgroundImage'
  // ) => {
  //   if (!user?.id) return

  //   try {
  //     setIsSaving(true)
  //     await dispatch(
  //       deleteProfileImageAsync({
  //         id: user.id,
  //         imageType
  //       })
  //     ).unwrap()

  //     // toast.success(`${imageType === 'profileImage' ? 'Profile' : 'Background'} image deleted!`);

  //     toast.success(
  //       `${imageType === 'profileImage' ? 'Profile' : 'Background'} image deleted!`,
  //       {
  //         autoClose: 3000,
  //         position: 'top-right'
  //       }
  //     )

  //     // Update local state to reflect deletion
  //     if (imageType === 'profileImage') {
  //       setProfileImage(usersvg)
  //       setSelectedProfileFile(null)
  //     } else {
  //       setCoverImage(backgroundsvg)
  //       setSelectedCoverFile(null)
  //     }
  //   } catch (error) {
  //     console.error('Failed to delete image:', error)
  //     toast.error('Failed to delete image. Please try again.', {
  //       autoClose: 3000,
  //       position: 'top-right'
  //     })
  //   } finally {
  //     setIsSaving(false)
  //   }
  // }
  const confirmDeleteImage = async () => {
    if (!user?.id || !imageTypeToDelete) return

    try {
      setDeleting(true)
      await dispatch(
        deleteProfileImageAsync({
          id: user.id,
          imageType: imageTypeToDelete
        })
      ).unwrap()

      toast.success(
        `${imageTypeToDelete === 'profileImage' ? 'Profile' : 'Background'} image deleted!`,
        {
          autoClose: 3000,
          position: 'top-right'
        }
      )

      // Update local state to reflect deletion
      if (imageTypeToDelete === 'profileImage') {
        setProfileImage(usersvg)
        setSelectedProfileFile(null)
      } else {
        setCoverImage(backgroundsvg)
        setSelectedCoverFile(null)
      }

      setDeleteConfirmOpen(false)
      setImageTypeToDelete(null)
    } catch (error) {
      console.error('Failed to delete image:', error)
      toast.error('Failed to delete image. Please try again.', {
        autoClose: 3000,
        position: 'top-right'
      })
    } finally {
      setDeleting(false)
    }
  }

  const confirmDelete = (type: 'profileImage' | 'backgroundImage') => {
    setImageTypeToDelete(type)
    setDeleteConfirmOpen(true)
  }

  // const confirmDelete = (imageType: 'profileImage' | 'backgroundImage') => {
  //   if (window.confirm(`Are you sure you want to delete your ${imageType}?`)) {
  //     handleDeleteImage(imageType)
  //   }
  // }

  // const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0]
  //   if (file) {
  //     const imageUrl = URL.createObjectURL(file)
  //     setProfileImage(imageUrl)
  //   }
  // }

  // const handleCoverImageChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0]
  //   if (file) {
  //     const imageUrl = URL.createObjectURL(file)
  //     setCoverImage(imageUrl)
  //   }
  // }

  // const handleSaveChanges = () => {
  //   setIsEditing(false)
  //   // Here you would typically upload the images to a server
  //   // and save the changes to a database
  // }

  // const handleCancel = () => {
  //   setIsEditing(false)
  //   // Optionally reset to previous images if needed
  // }

  return (
    <>
      <div className='mx-auto w-full max-w-full overflow-hidden rounded-3xl shadow-md'>
        {/* <ToastContainer position="top-right" autoClose={3000} /> */}

        {/* Cover Image Section */}
        <div className='relative h-60 w-full'>
          <Image
            src={coverImage}
            alt='Cover Image'
            fill
            className='object-cover'
            // unoptimized={!coverImage.startsWith('blob:')}
          />

          {isEditing && coverImage !== backgroundsvg && (
            <Button
              variant='destructive'
              size='sm'
              className='absolute left-4 top-4 bg-red-500/70 text-white hover:bg-red-600/70'
              onClick={() => confirmDelete('backgroundImage')}
              disabled={isSaving}
            >
              Delete Cover
            </Button>
          )}
          {/* <Image src={coverImage || "/placeholder.svg"} alt="Cover Image" fill className="object-cover" priority /> */}

          {/* Overlay text */}
          {/* <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-10">
          <h1 className="text-4xl md:text-5xl font-thin tracking-wider">Banner Template</h1>
          <p className="text-sm md:text-base tracking-wide mt-1">Lorem ipsum dolor</p>
        </div> */}

          {/* Edit Cover Button */}
          {isEditing ? (
            <Button
              variant='secondary'
              size='sm'
              className='absolute right-4 top-4 bg-gray-700/70 text-white hover:bg-gray-600/70'
              onClick={() => coverInputRef.current?.click()}
            >
              <Camera className='mr-1 h-4 w-4' />
              Change Cover
            </Button>
          ) : (
            <Button
              variant='secondary'
              size='sm'
              className='absolute bottom-4 right-4 bg-gray-700/70 text-white hover:bg-gray-600/70'
              onClick={() => setIsEditing(true)}
            >
              Edit Cover
            </Button>
          )}

          <input
            type='file'
            ref={coverInputRef}
            onChange={handleCoverImageChange}
            className='hidden'
            accept='image/*'
          />
        </div>

        {/* Profile Section */}
        <div className='relative bg-purple-50 px-6 py-6'>
          <div className='flex flex-col items-start sm:flex-row sm:items-center'>
            {/* Profile Image */}
            <div className='relative -mt-16 sm:-mt-20'>
              <div className='relative h-24 w-24 overflow-hidden rounded-full border-4 border-white sm:h-32 sm:w-32'>
                {/* <Image src={profileImage || "/placeholder.svg"} alt="Profile Image" fill className="object-cover" /> */}

                <Image
                  src={profileImage}
                  alt='Profile Image'
                  fill
                  className='object-cover'
                  // unoptimized={!profileImage.startsWith('blob:')}
                />
                {isEditing && (
                  <button
                    className='absolute inset-0 flex items-center justify-center bg-black/30 text-white'
                    onClick={() => profileInputRef.current?.click()}
                  >
                    <Camera className='h-6 w-6' />
                  </button>
                )}
              </div>
              <input
                type='file'
                ref={profileInputRef}
                onChange={handleProfileImageChange}
                className='hidden'
                accept='image/*'
              />
            </div>

            {/* Profile Info */}
            <div className='mt-4 sm:ml-6 sm:mt-0'>
              <h2 className='text-xl font-semibold text-gray-800'>{name}</h2>
              {isEditing ? (
                <button
                  className='text-sm text-purple-600 hover:text-purple-800'
                  onClick={() => profileInputRef.current?.click()}
                >
                  Change Your Profile Photo
                </button>
              ) : (
                <p className='text-sm text-gray-600'>
                  Change Your Profile Photo
                </p>
              )}
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className='ml-auto mt-4 flex gap-2 sm:mt-0'>
                <Button
                  variant='default'
                  className='bg-blue-900 hover:bg-blue-950'
                  disabled={isSaving}
                  onClick={handleSaveChanges}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button variant='outline' onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDeleteImage}
        deleting={deleting}
        title='Confirm Image Deletion'
        description={`Are you sure you want to delete your ${imageTypeToDelete === 'profileImage' ? 'profile' : 'background'} image? This action cannot be undone.`}
      />
    </>
  )
}
