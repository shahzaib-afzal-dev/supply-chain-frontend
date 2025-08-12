import ThemeComponent from '@/components/organism/auth/themeComponent'
import UpdatePasswordForm from '@/components/organism/auth/updatePasswordForm'

export default function UpdatePassword() {
  return (
    <div className="min-h-screen element flex justify-center overflow-auto items-center bg-[linear-gradient(to_top_right,_#E5D9F2_20%,_white_60%,_white_60%,_#E5D9F2_100%)]">
      <div className="lg:max-w-7xl max-w-full w-full grid grid-cols-1 xl:grid-cols-2 rounded-xl ">
        {/* Left Section (Form Section) */}
        <UpdatePasswordForm/>

        {/*Right Section */}
        <ThemeComponent/>
      </div>
    </div>
  )
}
