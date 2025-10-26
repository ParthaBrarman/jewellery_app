import React, { useState } from 'react'
import { adminMenu } from '../Constants/Menu';
import { Link } from 'react-router-dom';
import SearchArow from './SearchArow';
import CloseArrow from './CloseArrow';

export default function PagesSearch() {
    const [pageSearch, setPageSearch] = useState("");

    const handlePageSearch = (e) => {
        setPageSearch(e.target.value.toLowerCase())
    };

    const adminMenuFilter = adminMenu.filter((item) =>
        item.Menu?.toLowerCase().includes(pageSearch)
    )

  return <div className="w-[50%] ml-auto mr-6 relative">
      <div className="w-full relative">
        <input type="text" placeholder="Search Here..." className="rounded-t-[10px] !h-12 !pr-[80px]"
              onChange={handlePageSearch}
              value={pageSearch}
         />
         <div className='absolute right-4 top-0 h-full flex items-center gap-2'>
          {pageSearch &&
            <button className='cursor-pointer text-[25px]'
              onClick={() => setPageSearch("")}
            >
              <CloseArrow/>
            </button>
          }
          <button className='cursor-pointer text-[25px]'><SearchArow/></button>
         </div>
      </div>
      {pageSearch &&
        <div className="absolute w-full bg-[#313131] p-4 rounded-b-[10px] shadow-md border border-t-0">
          <ul>
            {adminMenuFilter.length > 0 ? (
                adminMenuFilter.map((item, index) => (
                  <li key={index} className='mb-2'>
                    <Link to={item.URL} className='block'>
                      {item.Menu}
                    </Link>
                  </li>
                ))
                ) : (
                  <p className="text-gray-500 text-sm py-2">No results found</p>
            )}
          </ul>
        </div>
      }
    </div>;
}
