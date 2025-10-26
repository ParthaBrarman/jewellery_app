import React, { useEffect, useState } from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { Link } from "react-router-dom";
import { getAllBanner } from "../Data/Data";


export const Banner = () => {
  const [bannerApi, setBannerApi] = useState([]);

  useEffect(() => {

    const getFuc = async () => {
      try{
        const response = await getAllBanner();
        setBannerApi(response.data)
      } catch (err) {
        console.log('banne Api fetch failed!', err);
        
      }
    }
    getFuc();
  }, [])
  
  // console.log("banner",bannerApi);
  

  return (
    <section className="relative banner">
      <Splide options={{ rewind: true, type: "loop", padding: "10%", arrows: false, autoplay: true, interval: 3000, speed: 800, pauseOnHover: true,  }} aria-label="React Splide Example">
       {bannerApi?.map((content, index) => {
        const {subHeading, heading, discription, image} = content;
        return(
          <SplideSlide key={index} className={`${index === 3 ? "text-white" : "black"} text-black`}>
            <div className="bnr_mn_content">
              <div className="bnr_bg relative">
                <Link className="block w-full h-full cursor-pointer">
                  <img src={image} alt={heading} className="w-full" />
                </Link>
              </div>
              <div className="txt_wrp hidden absolute top-0 left-0 right-0 bottom-0 flex flex-col items-center justify-center">
                <div className="container">
                  <div className="text">
                    <div className="heading_wrp">
                      <h4 className={`${index === 3 ? "!font-bold" : ""}`}>{subHeading}</h4>
                      <h1>{heading}</h1>
                    </div>
                    <div className="bnr_dec">
                      {discription}
                    </div>
                    <div className="btn_wrp">
                      {/* <Link className="btn">Shop Now</Link> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SplideSlide>
        )
       })}
      </Splide>
    </section>
  );
};
