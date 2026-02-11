import React from "react";
const Topbar = () => {
  return (
    <div className="bg-[#0c0c0c] border-b border-[#c9ab81]/20 py-4 hidden lg:block">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-[#c9ab81]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-[#a5a5a5]  ">
              Restaurant St, Delicious City, London 9578, UK
            </span>
          </div>

          <div className="flex items-center gap-1">
            <div className="w-px h-6 bg-[#c9ab81]/20 mx-4" />
          </div>

          <div className="flex items-center gap-2">
            <svg
              className="w-5 h-5 text-[#c9ab81]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-[#a5a5a5]  ">
              Daily : 8.00 am to 10.00 pm
            </span>
          </div>

          <a
            href="tel:+11234567890"
            className="flex items-center gap-2 hover:text-[#c9ab81] transition-colors"
          >
            <svg
              className="w-5 h-5 text-[#c9ab81]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-[#a5a5a5]  ">+1 123 456 7890</span>
          </a>

          <div className="w-px h-6 bg-[#c9ab81]/20 mx-4" />

          <a
            href="mailto:booking@Sri Anna Venkateshwara.com"
            className="flex items-center gap-2 hover:text-[#c9ab81] transition-colors"
          >
            <svg
              className="w-5 h-5 text-[#c9ab81]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-[#a5a5a5]  ">
              booking@Sri Anna Venkateshwara.com
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
