import ForgetPasswordForm from '@/components/organism/auth/ForgetPasswordForm'
import ThemeComponent from '@/components/organism/auth/themeComponent'
import React from 'react'

export default function ForgetPassword() {
  return (
    <div className="min-h-screen element flex justify-center overflow-auto items-center bg-[linear-gradient(to_top_right,_#E5D9F2_20%,_white_60%,_white_60%,_#E5D9F2_100%)]">
      <div className="lg:max-w-7xl max-w-full w-full grid grid-cols-1 xl:grid-cols-2 rounded-xl ">
        {/* Left Section (Form Section) */}
        <ForgetPasswordForm/>

        {/*Right Section */}
        <ThemeComponent/>
      </div>
    </div>
  )
}
