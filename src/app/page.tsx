import Image from "next/image";
import logo from '@/assets/logo.svg';
import ThemeComponent from "@/components/organism/auth/themeComponent";
import arrowCircle from '@/assets/auth/arrowCircle.svg';
import vector from '@/assets/auth/vector.svg';
import google from '@/assets/auth/google.svg';
import microsoft from '@/assets/auth/microsoft.svg';
import eye from '@/assets/auth/eye.svg'
import { Button } from "@/components/ui/button";

export default function Login() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-[linear-gradient(to_top_right,_#E5D9F2_20%,_white_60%,_white_60%,_#E5D9F2_100%)]">
      <div className="lg:max-w-7xl max-w-full w-full grid grid-cols-1 md:grid-cols-2 rounded-xl ">
        {/* Left Section (Form Section) */}
        <div className="p-8 md:p-12 lg:px-32">
          
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Image src={logo} alt="logo image" width={100} height={100} />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-semibold mb-4 text-gray-700 flex justify-center whitespace-nowrap">
            Welcome to the Supply Chain Portal
          </h2>
          <p className="mb-8 text-gray-500 flex justify-center">
            Optimize Your Supply Chain Efficiency
          </p>

          {/* Social Sign-In */}
          <div className="flex flex-col gap-4 mb-6">
            <Button className="flex items-center justify-center p-3 bg-white text-black rounded-full shadow-sm button" >
              <Image
                src={google}
                alt="Google"
                className="w-6 h-6 mr-3"
              />
              Sign in with Google
            </Button>
            <Button className="flex items-center justify-center p-3 bg-white text-black rounded-full shadow-sm button">
              <Image
                src={microsoft}
                alt="Microsoft"
                className="w-5 h-5 mr-3"
              />
              Sign in with Microsoft
            </Button>
          </div>

          <p className="text-center text-gray-400 mb-4">or login with email</p>

          {/* Login Form */}
          <form>
            <div className="mb-4">
              <label htmlFor="email" className="text-sm text-gray-600">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter Your Email"
                className="w-full px-4 py-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="text-sm text-gray-600">
                Password
              </label>
              <div className="relative ">
              <input
                id="password"
                type="password"
                placeholder="Enter Your Password"
                className=" w-full px-4 py-3 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Image src={eye} className="absolute top-5 right-5 cursor-pointer" alt='eye img' width={25} height={25}/>
              </div>
              <a href="#" className="text-sm text-primary flex justify-end mt-2">
                Forgot Password?
              </a>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <label htmlFor="remember" className="ml-2 text-gray-600 text-sm">
                Yes, I want personalized insights and workflow recommendations, we promise no spamming. (Optional) 
                </label>
              </div>
              
            </div>

            {/* Submit Button */}
            <Button className="w-full loginButton flex justify-between px-10 items-center bg-primary text-white py-3 rounded-full hover:bg-opacity-95 transition">
              <span className="">Let’s Get Started</span> 
              <div className="relative"><Image src={arrowCircle} className="w-[40px] h-[40px]" alt="arrow img"/> <Image className="absolute top-2 right-2" src={vector} alt="vector"/></div>
            </Button>
          </form>
          <div className="mt-6 text-sm text-center">
          <p className="font-medium">
            Don’t have an account?{" "}
            <a href="#" className="font-extrabold">
              Register
            </a>
          </p>
          <p className="mt-4">By signing up, you agree to SellerMargins.io <a href="#" className=" font-semibold">Terms of Service</a> and <a href="#" className=" font-semibold">Privacy Policy.</a></p>
          </div>
        </div>

        <ThemeComponent/>
      </div>
    </div>
  );
}