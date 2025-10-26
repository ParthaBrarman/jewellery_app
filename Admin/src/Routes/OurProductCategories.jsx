import axios from "axios";
import React, { useEffect, useState } from "react";

export default function OurProductCategories() {
  const [ourProduct, setOurProduct] = useState([]);

  const URL = "http://localhost:3000/OurProductCategories";

  const fetchOurProductCategories = async () => {
    try {
      const res = await axios.get(URL);
      setOurProduct(res.data); 
    } catch (error) {
      console.log("Fetch fetchOurProductCategories", error);
    };
  };
  useEffect(() => {
    fetchOurProductCategories();
  }, []);

  console.log("fetchOurProductCategories", ourProduct);


  return <div className="max-w-[71.6%]">
      <div>OurProductCategories</div>
      <div className="">
        <div>
          <div className="itm_lft w-full bg-[#000000a3] overflow-auto p-4 fixed right-0 top-19 h-screen max-w-[300px]">
            <form action="mb-3">
              <div className="text-right">
                <button className="btn" type="submit">
                  Save
                </button>
              </div>
              <div className="mb-3">
                <label htmlFor="" className="w-full block mb-2">
                  Heading:
                </label>
                <input type="text" placeholder="Heading" />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="w-full block mb-2">
                  Paragraph:
                </label>
                <input type="text" placeholder="Paragraph" />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="w-full block mb-2">
                  Button Text
                </label>
                <input type="text" placeholder="Button Text" />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="w-full block mb-2">
                  Button URl
                </label>
                <input type="text" placeholder="Button URL" />
              </div>
              <div className="mb-3">
                <label htmlFor="" className="w-full block mb-2">
                  Image
                </label>
                <input type="file" />
              </div>
            </form>
          </div>
          <div className="itm_rigt">
            <div className="">
              <ul className="grid grid-cols-2 gap-4">
                {ourProduct.map((item, index) => <li key={index}>
                    <div className="card_wrp bg-[var(--color-gray-800)] p-4">
                      <div className="media mb-4">
                        <img src={item.image} alt={item.heading} className="max-h-[300px] w-full object-cover" />
                      </div>
                      <div className="info">
                        <h4>
                          {item.heading}
                        </h4>
                        <p>
                          {item.discription}
                        </p>
                      </div>
                    </div>
                  </li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
