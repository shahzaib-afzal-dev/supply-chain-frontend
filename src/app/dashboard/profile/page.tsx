import OrderWebhookSettings from '@/components/organism/dashboard/myProfile/orderWebhookForm'
import ProfileBanner from '@/components/organism/dashboard/myProfile/ProfileBanner'
import ProfileSettingForm from '@/components/organism/dashboard/myProfile/ProfileSettingForm'
import ProfileSettingNav from '@/components/organism/dashboard/myProfile/ProfileSideNav'
import SecuritySettings from '@/components/organism/dashboard/myProfile/securitySettingForm'
import TaskSettings from '@/components/organism/dashboard/myProfile/tasksSettingForm'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'

export default function Profile() {
  return (
    <div className='grid grid-cols-12'>
      <div className='col-span-12 rounded-lg xl:col-span-9'>
        {/* <h1 className='mb-2 text-2xl font-semibold text-blue-900'>Profile Settings</h1> */}
        <ProfileBanner/>
        <ProfileSettingForm />
      </div>
      <div className='col-span-2'>
        <ProfileSettingNav/>
        <ProfileCompletion />
      </div>
      <SecuritySettings />
      <TaskSettings />
      <OrderWebhookSettings />
    </div>
  )
}
