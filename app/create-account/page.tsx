"use client"
import { useRouter } from "next/navigation";

export default function CreateAccount() {

  const router = useRouter();
  const handleClick = ()=>{
    router.push('/profile');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full px-4 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
        {/* Card */}
        <div className="p-5">
          {/* Title */}
          <h1 className="text-xl font-semibold text-gray-900 text-[30px] mb-4">
            Create your <br /> PopX account
          </h1>

          {/* Full Name */}
          <div className="mb-6 relative">
            <label className="block text-xs font-medium text-violet-500 mb-1 absolute -top-2 left-2 px-1 bg-gray-50 w-1/4 md:w-1/5">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-purple-600 placeholder-black"
            />
          </div>

          {/* Phone Number */}
          <div className="mb-6 relative">
            <label className="block text-xs font-medium text-violet-500 mb-1 absolute -top-2 left-2 px-1 bg-gray-50 w-1/4 md:w-1/5">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-black focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Email */}
          <div className="mb-6 relative">
            <label className="block text-xs font-medium text-violet-500 mb-1 absolute -top-2 left-2 px-1 bg-gray-50 w-1/4 md:w-1/5">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-black focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <label className="block text-xs font-medium text-violet-500 mb-1 absolute -top-2 left-2 px-1 bg-gray-50 w-1/4 md:w-1/5">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-black focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Company Name */}
          <div className="mb-6 relative">
            <label className="block text-xs font-medium text-violet-500 mb-1 absolute -top-2 left-2 px-1 bg-gray-50 w-1/4 md:w-1/5">
              Company name
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-black focus:outline-none focus:border-purple-600"
            />
          </div>

          {/* Agency */}
          <div className="mb-6">
            <p className="text-sm text-gray-800 mb-2">Are you an Agency?<span className="text-red-500">*</span></p>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-gray-800">
                <input
                  type="radio"
                  name="agency"
                  defaultChecked
                  className="text-violet-500 scale-150"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-800">
                <input
                  type="radio"
                  name="agency"
                  className="text-violet-500 scale-150"
                />
                No
              </label>
            </div>
          </div>

          {/* Button */}
          <button 
            className="w-full bg-purple-600 text-white text-sm font-medium py-3 rounded-md hover:bg-purple-700 transition"
            onClick={handleClick}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};