'use client'

import { useEffect, useRef, useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { selectUser } from '@/store/modules/user/selectors'
import {
  updateProfileAsync,
  deleteProfileImageAsync
} from '@/store/modules/user/thunks'
import { Button } from '@/components/ui/button'
import Input from '@/components/ui/Input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import Image from 'next/image'
import fileUploadIcon from '@/assets/dashboard/fileUpload.svg'
import deleteIcon from '@/assets/dashboard/profile/delete.svg'
import { toast } from 'react-toastify'
import DeleteConfirmationDialog from '@/components/organism/dashboard/DeleteConfirmationDialog'
// import dynamic from 'next/dynamic'
// import { UpdateProfilePayload } from '@/store/modules/auth/thunks';
// import { set } from 'lodash';

// const ToastContainer = dynamic(
//   () => import('react-toastify').then(mod => mod.ToastContainer),
//   { ssr: false }
// )

export default function ProfileSettingForm() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectUser)

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [position, setPosition] = useState(user?.position || '')
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '')
  const [linkedinLink, setlinkedinLink] = useState(user?.linkedinLink || '')
  const [language, setLanguage] = useState(user?.language || 'en-US')
  // const [notifications, setNotifications] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [subscription, setSubscription] = useState(
    user?.subscription || 'email'
  )
  const [isSaving, setIsSaving] = useState(false)
  const [notificationFrequency, setNotificationFrequency] = useState(
    user?.notifications || 'daily'
  )
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // Pre-fill from Redux user
  useEffect(() => {
    console.log('User data:', user)
    if (user) {
      if (user.name) {
        const [first, ...last] = user.name.split(' ')
        setFirstName(first || '')
        setLastName(last.join(' ') || '')
      }
      setPosition(user.position || '')
      setPhoneNumber(user.phoneNumber || '')
      setlinkedinLink(user.linkedinLink || '')
      setLanguage(user.language || 'en-US')
      setNotificationFrequency(user.notifications || 'daily')
      setSubscription(user.subscription || 'email')

      // setNotifications(user.notifications || '');
      setPreview(user.profileImage || null)

      // Log the state values after setting
      console.log('Set Language:', user.language || 'en-US')
      console.log('Set Notification Frequency:', user.notifications || 'daily')
      console.log('Set Subscription:', user.subscription || 'email')
    }
  }, [user])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  // const handleDeleteFile = () => {
  //   setSelectedFile(null)
  //   setPreview(user?.profileImage || null)
  // }

  //   const handleDeleteFile = async () => {
  //   if (selectedFile) {
  //     // If there's a selected file (not saved yet), just remove it locally
  //     setSelectedFile(null)
  //     setPreview(user?.profileImage || null)
  //   } else if (user?.profileImage) {
  //     // If there's a server image, confirm and delete it
  //     if (window.confirm('Are you sure you want to delete your profile image?')) {
  //       try {
  //         setIsSaving(true)
  //         await dispatch(
  //           deleteProfileImageAsync({
  //             id: user.id,
  //             imageType: 'profileImage'
  //           })
  //         ).unwrap()

  //         toast.success('Profile image deleted!', {
  //           autoClose: 3000,
  //           position: 'top-right'
  //         })

  //         setPreview(null)
  //       } catch (error) {
  //         console.error('Failed to delete image:', error)
  //         toast.error('Failed to delete image. Please try again.', {
  //           autoClose: 3000,
  //           position: 'top-right'
  //         })
  //       } finally {
  //         setIsSaving(false)
  //       }
  //     }
  //   }
  // }

  const handleDeleteFile = async () => {
    if (selectedFile) {
      setSelectedFile(null)
      setPreview(user?.profileImage || null)
    } else if (user?.profileImage) {
      setDeleteConfirmOpen(true)
    }
  }

  const confirmDeleteImage = async () => {
    try {
      setDeleting(true)
      await dispatch(
        deleteProfileImageAsync({
          id: user?.id ?? '',
          imageType: 'profileImage'
        })
      ).unwrap()

      toast.success('Profile image deleted!', {
        autoClose: 3000,
        position: 'top-right'
      })

      setPreview(null)
      setDeleteConfirmOpen(false)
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
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!user?.id) return;

  //   const updatedName = `${firstName} ${lastName}`.trim();

  //   const payload = {
  //     id: user.id,
  //     name: updatedName,
  //     position,
  //     phoneNumber,
  //     linkedinLink,
  //     language,
  //     notifications: notificationFrequency,
  //     subscription,
  //   };

  //   if (selectedFile) {
  //     const base64 = await new Promise<string>((resolve, reject) => {
  //       const reader = new FileReader();
  //       reader.readAsDataURL(selectedFile);
  //       reader.onload = () => resolve(reader.result as string);
  //       reader.onerror = reject;
  //     });
  //     Object.assign(payload, { profileImage: base64 });
  //   }

  //   dispatch(updateProfileAsync(payload));
  // };

  // inside ProfileSettingForm component
  // Replace the entire handleSubmit function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // if (!user?.id) return
    if (!user?.id || isSaving) return
    setIsSaving(true)

    const formData = new FormData()
    formData.append('name', `${firstName} ${lastName}`.trim())
    formData.append('position', position)
    formData.append('phoneNumber', phoneNumber)
    formData.append('linkedinLink', linkedinLink)
    formData.append('language', language)
    formData.append('notifications', notificationFrequency)
    formData.append('subscription', subscription)

    // Append file directly instead of base64
    if (selectedFile) {
      formData.append('profileImage', selectedFile)
    }

    dispatch(
      updateProfileAsync({
        id: user.id,
        formData // Send FormData instead of JSON payload
      })
    )

    toast.success('Profile updated successfully!', {
      autoClose: 3000,
      position: 'top-right'
    })

    setIsSaving(false)

    // toast.success('Profile updated successfully!');
  }

  return (
    <>
      {/* <ToastContainer /> */}
      <form
        onSubmit={handleSubmit}
        className='sm:grid sm:grid-cols-2 sm:gap-2 sm:gap-x-24 sm:px-16 sm:pt-8'
      >
        <Input
          label='First Name'
          placeholder='Type here'
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />
        <Input
          label='Last Name'
          placeholder='Type here'
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />
        <Input
          label='Position'
          placeholder='Enter your position'
          value={position}
          onChange={e => setPosition(e.target.value)}
        />
        <Input
          label='Phone Number'
          placeholder='Enter phone number'
          value={phoneNumber}
          onChange={e => setPhoneNumber(e.target.value)}
        />
        <Input
          label='Linkedin Profile'
          placeholder='Type here'
          value={linkedinLink}
          onChange={e => setlinkedinLink(e.target.value)}
        />

        <div className='py-2'>
          <label className='mb-1 block text-base font-medium text-blue-900'>
            Picture
          </label>
          <div className='rounded-2xl bg-white px-6 pb-2 pt-6'>
            <div
              className='flex w-full cursor-pointer flex-col items-center rounded-2xl border border-dashed border-gray-600 p-5 focus:ring-2 focus:ring-blue-400'
              onClick={() => fileInputRef.current?.click()}
            >
              {preview ? (
                <Image src={preview} alt='preview' width={55} height={55} />
              ) : (
                <Image src={fileUploadIcon} alt='img' width={55} height={55} />
              )}
              <p className='text-xs'>Upload Image</p>
            </div>
            <input
              type='file'
              accept='image/*'
              ref={fileInputRef}
              onChange={handleFileChange}
              hidden
            />
            <div className='mt-2 flex items-center justify-end gap-4 rounded-2xl bg-gray-100 py-2 pr-3'>
              <p>{selectedFile ? selectedFile.name : 'No Selected File'}</p>
              <span>-</span>
              <Image
                src={deleteIcon}
                alt='delete image'
                className='cursor-pointer'
                width={15}
                onClick={handleDeleteFile}
              />
            </div>
          </div>
        </div>

        <div className='flex flex-col lg:-mt-36 lg:gap-y-2'>
          <label className='block font-medium text-[#012F53]'>
            Select Language{' '}
          </label>
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className='countryDropdown p-4 py-6'>
              <SelectValue placeholder='Select Language' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value='en-US'>English (US)</SelectItem>
                <SelectItem value='en-GB'>English (UK)</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <label className='block font-medium text-[#012F53]'>
            Specify email notification frequency{' '}
          </label>
          <Select
            value={notificationFrequency}
            onValueChange={setNotificationFrequency}
          >
            <SelectTrigger className='countryDropdown p-4 py-6'>
              <SelectValue placeholder='Select email notification Time' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Notification Frequency</SelectLabel>
                <SelectItem value='daily'>Daily</SelectItem>
                <SelectItem value='weekly'>Weekly</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <label className='block font-medium text-[#012F53]'>
            Manage your email notification subscriptions{' '}
          </label>
          <Select value={subscription} onValueChange={setSubscription}>
            <SelectTrigger className='countryDropdown p-4 py-6'>
              <SelectValue placeholder='Select email subscription' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Subscriptions</SelectLabel>
                <SelectItem value='email'>Email</SelectItem>
                <SelectItem value='none'>None</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className='mx-auto mt-4 rounded-2xl bg-white p-1 px-8 text-center sm:col-span-2 sm:rounded-full sm:p-3'>
          <Button
            variant='ghost'
            className='rounded-2xl bg-white text-blue-900 hover:bg-transparent sm:mr-12'
            type='button'
          >
            Cancel
          </Button>
          <Button
            className='rounded-3xl xl:px-8 xl:py-6'
            type='submit'
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </form>
      <DeleteConfirmationDialog
        open={deleteConfirmOpen}
        onOpenChange={setDeleteConfirmOpen}
        onConfirm={confirmDeleteImage}
        deleting={deleting}
        title='Confirm Image Deletion'
        description='Are you sure you want to delete your profile image? This action cannot be undone.'
      />
    </>
  )
}
