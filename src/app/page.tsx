// import ThemeComponent from "@/components/organism/auth/themeComponent";
// import SignInForm from "@/components/organism/auth/signInForm";
'use client'
import dynamic from 'next/dynamic'

// Dynamic imports
const ThemeComponent = dynamic(() => import('@/components/organism/auth/themeComponent'), {
  ssr: false, 
})

const SignInForm = dynamic(() => import('@/components/organism/auth/signInForm'), {
  ssr: false,
})


export default function Login() {
  return (
    <div className="min-h-screen flex justify-center overflow-auto element items-center bg-[linear-gradient(to_top_right,_#E5D9F2_20%,_white_60%,_white_60%,_#E5D9F2_100%)]">
      <div className="lg:max-w-7xl max-w-full w-full grid grid-cols-1 xl:grid-cols-2 rounded-xl ">
        {/* Left Section (Form Section) */}
        <SignInForm/>

        {/*Right Section */}
        <ThemeComponent/>
      </div>
    </div>
  );
}