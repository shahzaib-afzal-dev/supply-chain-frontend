import ThemeComponent from "@/components/organism/auth/themeComponent";
import SignInForm from "@/components/organism/auth/signInForm";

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