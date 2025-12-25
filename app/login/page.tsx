"use client";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();
  const handleClick = ()=>{
    router.push("/profile");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="px-6 pt-12 flex flex-col space-y-6 max-w-md mx-auto w-full">
        
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">
            Signin to your<br />
            PopX account
          </h1>
          <p className="text-gray-600 text-base leading-relaxed text-[20px]">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>
        </div>
        
        {/* Form Section */}
        <div className="space-y-6 pt-4">

          {/* Email Address */}
          <div className="relative">
            <label className="absolute -top-3 left-3 text-xs font-medium text-violet-500 bg-gray-50 px-1 z-10 text-[15px] w-2/4 md:w-3/11">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              className="w-full pt-5 pb-5 px-4 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent"
            />
          </div>
          
          {/* Password */}
          <div className="relative">
            <label className="absolute -top-3 left-3 text-xs font-medium text-violet-500 bg-gray-50 px-1 z-10 text-[15px] w-2/4 md:w-3/11">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full pt-5 pb-5 px-4 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent"
            />
          </div>
          
          {/* Login Button */}
          <div>
            <button 
              className="w-full py-3.5 px-4 bg-gray-300 text-white font-medium rounded-lg transition-colors"
              onClick={handleClick}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}