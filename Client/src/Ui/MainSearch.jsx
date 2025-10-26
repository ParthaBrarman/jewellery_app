import React, { useEffect, useState } from 'react'
import { RiCloseLargeFill } from "react-icons/ri";
import { getAllProducts } from '../Data/Data';
import {Link} from "react-router-dom"

export const MainSearch = () => {
  const [mnSearch, setMnSearch] = useState("");
  const [product, setProduct] = useState([]);

    const handleMnSearch = (e) => {
        setMnSearch(e.target.value);
    };

    useEffect(() => {
      (async () => {
        try {
          const res = await getAllProducts()
          setProduct(res.data || [])
        } catch (err) {
          console.log("Search Api Error", Error);
        }
      })()
    }, [])
  
  const filterProduct = product.filter(item =>
    item.productName.toLowerCase().includes(mnSearch.toLowerCase())
  );

  // console.log(filterProduct);

  return <div className="mn_search">
      <div>
        <form action="">
          <div className="relative">
            <div>
              <label htmlFor="">Search Your Products...</label>
              <input type="text" placeholder="" value={mnSearch} onChange={handleMnSearch} className="outline-none border-1 border-[#E2E2E2] !h-[40px] py-1 pr-18 pl-4 w-full" />
              {mnSearch && <span className="absolute top-0 right-[70px] cursor-pointer h-full flex items-center justify-center" onClick={e => setMnSearch("")}>
                  <RiCloseLargeFill />
                </span>}
              <button className="w-[47px] h-full cursor-pointer flex items-center justify-center absolute top-0 right-0 bg-[#E689D2]">
                <svg width="15" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>
            {mnSearch && <div className="absolute p-4 bg-[#2e2a28] w-full text-white h-[250px] z-10 overflow-y-scroll flex flex-col gap-3 mn_search">
                {filterProduct.length > 0 ? filterProduct.map(item =>
                      <div key={item.id}>
                        <Link to={`${item.id}/product/${item.name}`}>
                          <div className="flex items-center gap-2">
                            <div className="media !w-[100px] !pb-[15%]">
                              <img
                                src={item.thumble}
                                alt={item.productName}
                                className="w-full h-20 object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h5 className="text-[18px]">
                                  {item.productName}
                                </h5>
                                <div className="flex items-center gap-4">
                                  <span>
                                    <s>
                                      {item.regularPrice}
                                    </s>
                                  </span>
                                  <span>
                                    {item.salePrice}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ) : <div className="py-2">No products found</div>}
              </div>}
          </div>
        </form>
      </div>
    </div>;
}
