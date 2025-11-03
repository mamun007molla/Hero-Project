import React from "react";

const Banner2 = ({ filterApp,setSearchApp,searchAPP }) => {
  return (
    <>
      <div className="hero bg-base-200 ">
        <div className="hero-content text-center">
          <div className="p-20">
            <h1
              className="text-5xl font-bold text-[#001931
]"
            >
              Our All Applications
            </h1>
            <p className="py-6 text-[#627382] font-normal">
              Explore All Apps on the Market developed by us. We code for
              Millions
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-[#001931]">
          ({filterApp.length}) Apps Found
        </h2>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search"  value={searchAPP} onChange={(e)=>setSearchApp(e.target.value)}/>
        </label>
      </div>
    </>
  );
};

export default Banner2;
