import ProfileSettingForm from '@/components/organism/dashboard/myProfile/ProfileSettingForm'
import SecuritySettings from '@/components/organism/dashboard/myProfile/securitySettingForm'
import ProfileCompletion from '@/components/organism/dashboard/ProfileCompletion'
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue
// } from '@/components/ui/select'

export default function Profile() {
  const connections = [
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier (Royal Home Brands)',
      code: '40000',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    },
    {
      company: 'Dummy supplier2 (Royal Home Brands)',
      code: '543433',
      contact: 'Default order contact',
      connected: 'July 5, 2024'
    }
  ]
  return (
    <div className='grid grid-cols-12'>
      <div className='childSection col-span-12 rounded-lg p-8 xl:col-span-10'>
        <h1 className='mb-2 text-2xl font-semibold'>Profile Settings</h1>
        <ProfileSettingForm />
      </div>
      <div className='col-span-2'>
        <h2 className='hidden w-64 text-center text-xl font-extrabold text-blue-900 xl:block'>
          Profile Completed
        </h2>
        <ProfileCompletion />
      </div>
      {/* <div className='network col-span-12 sm:col-span-10 sm:mt-8 sm:p-6'>
        <h2 className='mb-4 p-4 text-2xl font-semibold text-blue-900'>
          Security
        </h2>

        <div className='networkOuter rounded-3xl border px-2 py-6 shadow-xl lg:px-16 lg:py-12'>
          <div className='overflow-x-auto p-3'>
            <label className='block text-lg font-medium text-blue-900'>
              Password{' '}
            </label>
            <Select>
              <SelectTrigger className='countryDropdown p-4 py-6'>
                <SelectValue placeholder='Reset Password' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>North America</SelectLabel>
                  <SelectItem value='est'>
                    Eastern Standard Time (EST)
                  </SelectItem>
                  <SelectItem value='cst'>
                    Central Standard Time (CST)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div> */}
      <SecuritySettings/>

    </div>
  )
}
