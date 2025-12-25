"use client";
import { useRouter } from "next/navigation";

const Welcome = () => {

  const router = useRouter();

  const handleClick = (page:string)=>{
    router.push(page);
  };

  return (
    <div className="min-h-screen flex items-end justify-center bg-[#F7F8F9]">
      <div className="w-[375px] px-6 pb-8 flex flex-col space-y-6">
        <h1 className="font-bold text-[#1D2226] text-[28px]">
          Welcome to PopX
        </h1>

        <p className="text-[#6B7280] text-[18px] leading-relaxed">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <div className="space-y-4 pt-2">
          <button 
            className="w-full py-3.5 bg-[#6C25FF] text-white rounded-lg"
            onClick={()=>handleClick('create-account')}
          >
            Create Account
          </button>

          <button 
            className="w-full py-3.5 bg-[#6C25FF4B] text-[#1D2226] rounded-lg"
            onClick={()=>handleClick('login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;