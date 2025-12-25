import Image from 'next/image';

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 pt-12">
      <div className="max-w-md mx-auto w-full">

        {/* Header Section */}
        <div className="mb-6 bg-white">
          <h1 className="text-2xl font-medium text-gray-800 mb-4 p-4">
            Account Settings
          </h1>
          <div className="h-px bg-gray-200"></div>
        </div>

        {/* Profile Section */}
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
                <Image
                  src="/profile.png"
                  alt="Profile"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Camera Icon */}
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-violet-500 rounded-sm flex items-center justify-center shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3.5 w-3.5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Name and Email */}
            <div className="flex-1 pt-1">
              <h2 className="text-lg font-medium text-gray-900 mb-1 text-[20px]">
                Marry Doe
              </h2>
              <p className="text-base font-sans text-[17px] text-gray-800">
                Marry@Gmail.Com
              </p>
            </div>
          </div>

          {/* Text */}
          <p className="text-sm text-gray-800 leading-relaxed mt-9 font-medium text-[18px]">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing <br />
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut <br />
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>

        {/* Dashed Line */}
        <div className="mt-6 border-t border-dashed border-gray-300"></div>

      </div>
    </div>
  )
}

export default ProfilePage;