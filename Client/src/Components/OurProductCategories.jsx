import axios from 'axios';
import React, { useEffect, useState } from 'react'
import TopArrow from './TopArrow';
import {Link} from 'react-router-dom'
import { getALlOurProductCategories } from '../Data/Data';

export default function OurProductCategories() {
    const [apiData, setApiData] = useState([]);
    useEffect(() => {
        const getFun = async () => {
            try {
                const res = await getALlOurProductCategories();
                setApiData(res.data);
            } catch (err) {
                console.log("Fetch Error", err);
           }
        };
        getFun();
    }, [])
    // console.log(apiData);
    
  return (
      <section className='py-20'>
          <div className="top_heading_wrp center">
              <h5 className='sub_heading'>Our Products</h5>
              <h2 className='cmn_heading'>Explore <strong>Our Products</strong></h2>
          </div>
          <div>
              <div className="grid grid-cols-4 bg_shape relative">
                  {apiData?.map((item, index) => {
                      return (
                          <div key={index} className='relative overflow-hidden hoverSlideEffect'>
                              <Link className='absolute_link' to='/'></Link>
                              <div className="media afterCls relative overflow-hidden">
                                  <img src={item?.image} alt={item?.heading}
                                      className='w-full'
                                  />
                              </div>
                              <div className="info cart text-white absolute top-0 left-0 right-0 bottom-0 w-full h-full px-4 py-10 flex flex-col justify-end items-center text-center gap-3">
                                  <h3>{ item?.heading}</h3>
                                  <div className="margin_minus flex flex-col items-center gap-3">
                                    <p>{item?.discription}</p>
                                    <div className="svg_wrp">
                                        <TopArrow/>
                                    </div>
                                  </div>
                              </div>
                          </div>
                      )
                  })}
              </div>
          </div>
    </section>
  )
}
