import ProfileSettingForm from '@/components/organism/dashboard/myProfile/ProfileSettingForm'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'

export default function Profile() {
  return (
    <div className='grid grid-cols-12'>
      <div className='childSection col-span-12 rounded-lg p-8 xl:col-span-10'>
        <h1 className='mb-2 text-2xl font-semibold'>Profile Settings</h1>
        <ProfileSettingForm/>
      </div>
      <div className='col-span-2'>
        <h2 className='hidden w-64 text-center text-xl font-extrabold text-blue-900 xl:block'>
          Profile Completed
        </h2>
        <ProfileCompletion />
      </div>
    </div>
  )
}
