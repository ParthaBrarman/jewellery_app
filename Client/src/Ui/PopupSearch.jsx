import React, { useState } from 'react'
import { RiCloseLargeFill } from "react-icons/ri";

export const PopupSearch = ({popupsearch, setPopupSearch}) => {
    const [mnSearch, setMnSearch] = useState("");
    
    const handleMnSearch = (e) => {
        setMnSearch(e.target.value);
    };
  return (
    <div className="popup_search absolute top-0 left-0 h-full w-full z-30 bg-white flex items-center justify-center px-[15px]">
      <div className='w-full h-full'>
        <div className='max-w-[700px] w-full h-full mx-auto flex items-center justify-center gap-5'>
          <form action="" className='w-full'>
            <div className="relative w-full">
              <div>
                <input
                  type="text"
                  placeholder="Search Your Products..."
                  value={mnSearch}
                  onChange={handleMnSearch}
                  className="outline-none border-1 border-[#E2E2E2] h-[47px] py-1 pr-18 pl-4 w-full"
                />
                {mnSearch && 
                  <span className='absolute top-0 right-[70px] cursor-pointer h-full flex items-center justify-center'
                    onClick={(e) => setMnSearch("")}
                  >
                    <RiCloseLargeFill />
                  </span>
                }
                <button className="w-[47px] h-full cursor-pointer flex items-center justify-center absolute top-0 right-0 bg-[#E689D2]">
                  <svg
                    width="15"
                    height="16"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
              {mnSearch &&
                <div className="absolute p-4 bg-[#E689D2] w-full text-white h-[200px] z-10 overflow-y-scroll">
                  {mnSearch}
                </div>}
            </div>
          </form>
          <span onClick={(e) => setPopupSearch(false)}
                className='cursor-pointer'
            >
            <RiCloseLargeFill />
          </span>
        </div>
      </div>
    </div>
  );
};
