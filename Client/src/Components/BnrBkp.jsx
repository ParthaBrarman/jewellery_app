import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { banner1 } from "../assets/images";
import { Link } from "react-router-dom";

const bannerApi = [
  {
    Image: banner1,
    subHeading: "Discover a Wide",
    heading: "Range of Wholesale Products",
    paragraph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam faucibus velit non arcu venenatis lacinia. Aenean ut leo ac nibh imperdiet lobortis."
  },
  {
    Image: banner1,
    subHeading: "Discover a Wide",
    heading: "Range of Wholesale Products",
    paragraph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam faucibus velit non arcu venenatis lacinia. Aenean ut leo ac nibh imperdiet lobortis."
  },
  {
    Image: banner1,
    subHeading: "Discover a Wide",
    heading: "Range of Wholesale Products",
    paragraph: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam faucibus velit non arcu venenatis lacinia. Aenean ut leo ac nibh imperdiet lobortis."
  }
]

export const Banner = () => {
  return (
    <section className="relative">
      <Splide options={{ rewind: true }} aria-label="React Splide Example">
       {bannerApi?.map((content, index) => {
        const {Image, subHeading, heading, paragraph} = content;
        return(
          <SplideSlide>
            <div className="bnr_mn_content">
              <div className="bnr_bg relative">
                <img src={Image} alt={heading} className="w-full"/>
              </div>
              <div className="txt_wrp absolute top-0 left-0 right-0 bottom-0 flex flex-col items-center justify-center">
                <div className="container">
                  <div className="text">
                    <div className="heading_wrp">
                      <h4>{subHeading}</h4>
                      <h1>{heading}</h1>
                    </div>
                    <div className="bnr_dec">
                      {paragraph}
                    </div>
                    <div className="btn_wrp">
                      <Link className="btn">Shop Now</Link>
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
