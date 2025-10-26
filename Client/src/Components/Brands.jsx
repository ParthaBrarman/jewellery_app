import React, { useEffect, useState } from 'react'
import { Splide, SplideSlide } from '@splidejs/react-splide';
import "@splidejs/react-splide/css";
import { getAllBrand } from '../Data/Data';
import { Link } from 'react-router-dom';

export default function Brands() {

  const [brand, setBrabd] = useState([]);
  const [loader, setLoader] = useState(true);

  const fetchBrand = async () => {
    try {
      const res = await getAllBrand();
      setBrabd(res.data);
    } catch (err) {
      console.log("Brand Fetch Error:", err);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchBrand();
  },[])

  // console.log("brand", brand);
  

  return <section>
      <div className="brnad_mn pb-20 relative bg_shape">
        <div className="container">
          <div className="top_wrp mb-10 text-center">
            <h4 className="sub_heading">Brands</h4>
            <h2>
              Our Trusted <strong>Brands</strong>
            </h2>
        </div>
        {loader ? (
          <p>...........Loading.............</p>
        ) : (
            <div className="brand_slide_wrp">
              <Splide options={{
                rewind: true,
                perPage: 5,
                gap: "20px",
                autoplay: true,
                breakpoints: {
                    1024: { perPage: 4 },
                    768: { perPage: 3 },
                    480: { perPage: 2 },
                },
              }}
                aria-label="Brand section slider"
                >
                {brand.map((brand, index) => (
                  <SplideSlide key={index}>
                    <div className="media_mn">
                      <Link to={brand.buttonLink}>
                        <div className="media">
                          <img src={brand.brandImg} alt="" />
                        </div>
                      </Link>
                    </div>
                </SplideSlide>
               ))}
              
            </Splide>
          </div>
        )}
        </div>
      </div>
    </section>;
}
