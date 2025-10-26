import { useState } from "react";
import axios from "axios";

export default function ProductAdd() {
  const [inputData, setInputData] = useState({
    productName: "",
    description: "",
    category: "",
    brand: "",
    sku: "",
    stockQuantity: "",
    regularPrice: "",
    salePrice: "",
    tag: "",
    thumble: ""
  });

  const handleInput = (e) => {
    const { name, value, files, type } = e.target;
    if (type === "file" && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setInputData(prev => ({ ...prev, thumble: reader.result }));
      };
      reader.readAsDataURL(file);
    }else {
      setInputData(prev => ({...prev, [name]: value}))
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if ([inputData.productName, inputData.description, inputData.category, inputData.brand, inputData.sku, inputData.stockQuantity, inputData.regularPrice, inputData.salePrice, inputData.tag, inputData.thumble].some(field => !field)) {
      alert("all field are required..");
      return;
    }

    try {
      const resp = await axios.post("http://localhost:3000/products", inputData, {
        headers: { "Content-Type" : "application/json" },
      });
      alert("Product Added Successfully..");
      console.log("Server Response", resp.data);
      setInputData({
        productName: "",
        description: "",
        category: "",
        brand: "",
        sku: "",
        stockQuantity: "",
        regularPrice: "",
        salePrice: "",
        tag: "",
        thumble: ""
      })
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product.");
    }

  }

  return <div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div>
                  <form action="" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-8 bg-zinc-800 py-8 px-6 rounded-md">
                      <div className="left">
                        <div className="field">
                          <label htmlFor="">Product Name</label>
                          <input type="text" name="productName" placeholder="Type name here"
                            value={inputData?.productName}
                            onChange={handleInput}
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="">Description</label>
                          <textarea name="description" id="" placeholder="Type Description here"
                            value={inputData?.description}
                            onChange={handleInput}
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="">Category</label>
                          <input type="text" name="category" placeholder="Type Category here"
                            value={inputData?.category}
                            onChange={handleInput}
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="">Brand Name</label>
                          <input type="text" name="brand" placeholder="Type brand name here"
                            value={inputData?.brand}
                            onChange={handleInput}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="field">
                            <label htmlFor="">SKU</label>
                            <input type="text" name="sku" placeholder="Fox-3983"
                              value={inputData?.sku}
                              onChange={handleInput}
                            />
                          </div>
                          <div className="field">
                            <label htmlFor="">Stock Quantity</label>
                            <input type="text" name="stockQuantity" placeholder="1258"
                              value={inputData?.stockQuantity}
                              onChange={handleInput}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="field">
                            <label htmlFor="">Regular Price</label>
                            <input type="text" name="regularPrice" placeholder="₹1000"
                              value={inputData?.regularPrice}
                              onChange={handleInput}
                            />
                          </div>
                          <div className="field">
                            <label htmlFor="">Sale Price</label>
                            <input type="text" name="salePrice" placeholder="₹450"
                              value={inputData?.salePrice}
                              onChange={handleInput}
                            />
                          </div>
                        </div>
                        <div className="field">
                          <label htmlFor="">Tag</label>
                          <textarea name="tag" id="" placeholder="Type Tag here"
                            value={inputData?.tag}
                            onChange={handleInput}
                          />
                        </div>
                      </div>
                      <div className="right">
                        <div>
                          <div>
                            <div className="h-[400px] w-full bg-white rounded-md p-2 mb-10">
                              <div className="w-full h-full bg-zinc-600 rounded-md">
                                {inputData.thumble &&
                                  <img src={inputData.thumble} alt={inputData.productName}
                                    className="w-full h-full object-cover"
                                  />
                                }
                              </div>
                            </div>
                          </div>
                          <div className="file field !mb-10">
                            <label htmlFor="">Product Gallery</label>
                            <div className="relative border-3 border-dashed overflow-hidden">
                              <input type="file" name="thumble" className="!h-[160px] !border-dashed relative z-2 cursor-pointer opacity-0"
                              onChange={handleInput}
                              />
                              <div className="absolute w-fullh-full p-4 top-0 left-0 right-0 bottom-0 flex justify-center items-center flex-col gap-4">
                                <svg width="51" height="43" viewBox="0 0 51 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M47.5 0H3.5C2.57174 0 1.6815 0.368749 1.02513 1.02513C0.368749 1.6815 0 2.57174 0 3.5V39.5C0 40.4283 0.368749 41.3185 1.02513 41.9749C1.6815 42.6312 2.57174 43 3.5 43H47.5C48.4283 43 49.3185 42.6312 49.9749 41.9749C50.6312 41.3185 51 40.4283 51 39.5V3.5C51 2.57174 50.6312 1.6815 49.9749 1.02513C49.3185 0.368749 48.4283 0 47.5 0ZM3.5 3H47.5C47.6326 3 47.7598 3.05268 47.8536 3.14645C47.9473 3.24021 48 3.36739 48 3.5V31.875L39.975 23.85C39.3154 23.1996 38.4263 22.835 37.5 22.835C36.5737 22.835 35.6846 23.1996 35.025 23.85L29.85 29.025C29.8055 29.0735 29.7514 29.1122 29.6912 29.1387C29.6309 29.1652 29.5658 29.1789 29.5 29.1789C29.4342 29.1789 29.3691 29.1652 29.3088 29.1387C29.2486 29.1122 29.1945 29.0735 29.15 29.025L17.975 17.85C17.3154 17.1996 16.4263 16.835 15.5 16.835C14.5737 16.835 13.6846 17.1996 13.025 17.85L3 27.875V3.5C3 3.36739 3.05268 3.24021 3.14645 3.14645C3.24021 3.05268 3.36739 3 3.5 3ZM47.5 40H3.5C3.36739 40 3.24021 39.9473 3.14645 39.8536C3.05268 39.7598 3 39.6326 3 39.5V32.125L15.15 19.975C15.1945 19.9265 15.2486 19.8878 15.3088 19.8613C15.3691 19.8348 15.4342 19.8211 15.5 19.8211C15.5658 19.8211 15.6309 19.8348 15.6912 19.8613C15.7514 19.8878 15.8055 19.9265 15.85 19.975L27.025 31.15C27.6846 31.8004 28.5737 32.165 29.5 32.165C30.4263 32.165 31.3154 31.8004 31.975 31.15L37.15 25.975C37.1945 25.9265 37.2486 25.8878 37.3088 25.8613C37.3691 25.8348 37.4342 25.8211 37.5 25.8211C37.5658 25.8211 37.6309 25.8348 37.6912 25.8613C37.7514 25.8878 37.8055 25.9265 37.85 25.975L48 36.125V39.5C48 39.6326 47.9473 39.7598 47.8536 39.8536C47.7598 39.9473 47.6326 40 47.5 40ZM30.725 16.275C30.4922 16.0422 30.3081 15.7653 30.1836 15.4606C30.0591 15.1558 29.9967 14.8292 30 14.5C30 13.837 30.2634 13.2011 30.7322 12.7322C31.2011 12.2634 31.837 12 32.5 12C33.163 12 33.7989 12.2634 34.2678 12.7322C34.7366 13.2011 35 13.837 35 14.5C35 15.163 34.7366 15.7989 34.2678 16.2678C33.7989 16.7366 33.163 17 32.5 17C32.1708 17.0033 31.8442 16.9409 31.5394 16.8164C31.2347 16.6919 30.9578 16.5078 30.725 16.275Z" fill="#efbf04"/>
                                </svg>
                                {inputData.thumble &&
                                  <p className="text-white line-clamp-2 break-all text-[14px]">{ inputData.thumble }</p>
                                }
                              </div>
                            </div>
                          </div>
                          <div className="progress_bar mb-8">
                            <div className="flex items-center gap-4">
                              <div className="w-[50px] h-[50px] bg-zinc-500 rounded-md overflow-hidden">
                                {inputData.thumble &&
                                <img src={inputData.thumble} alt={inputData.thumble}
                                  className="h-full w-full object-cover"
                                />
                                }
                              </div>
                              <div className="flex-1">
                                {inputData.productName &&
                                  <p className="mb-4">{ inputData.productName }</p>
                                }
                                <div className="progress w-full h-[4px] rounded-[2px] bg-[#ffffff]
                                  relative 
                                " >
                                  <div className={`progress_before ${inputData.thumble ? "!w-full" : ""}`}></div>
                                </div>
                              </div>
                              <div className="">
                                <svg width="20" height="20" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M13 0.0234375C20.1552 0.0234375 25.9766 5.84482 25.9766 13C25.9766 20.1552 20.1552 25.9766 13 25.9766C5.84482 25.9766 0.0234375 20.1552 0.0234375 13C0.0234375 5.84482 5.84482 0.0234375 13 0.0234375ZM18.9092 6.99121C18.6749 7.00994 18.4552 7.10815 18.2861 7.26855L18.2168 7.3418L10.5713 16.4404L7.75977 13.3154H7.75879C7.67015 13.2124 7.56201 13.1281 7.44043 13.0674C7.31838 13.0065 7.18495 12.9697 7.04883 12.9609C6.91279 12.9522 6.77624 12.9709 6.64746 13.0156C6.51873 13.0603 6.40016 13.1306 6.29883 13.2217C6.19748 13.3129 6.11468 13.4235 6.05664 13.5469C5.99865 13.6702 5.96657 13.8043 5.96094 13.9404C5.95534 14.0767 5.9767 14.2131 6.02441 14.3408C6.0602 14.4366 6.10972 14.5267 6.17188 14.6074L6.23828 14.6846L9.83789 18.6846C9.93382 18.7912 10.0516 18.8762 10.1826 18.9346C10.2807 18.9783 10.3848 19.0063 10.4912 19.0176L10.5986 19.0234H10.6162C10.7627 19.0211 10.9067 18.9868 11.0391 18.9238C11.1715 18.8608 11.2895 18.7705 11.3838 18.6582L19.7832 8.6582H19.7842C19.9541 8.44986 20.035 8.18271 20.0098 7.91504C19.9846 7.64749 19.8551 7.40046 19.6494 7.22754C19.4435 7.0546 19.1772 6.96985 18.9092 6.99121Z" fill="#efbf04" stroke="#efbf04" stroke-width="0.046875" />
                                </svg>
                              </div>
                            </div>
                          </div>
                          <div className="btn_wrp grid grid-cols-3 gap-4">
                            <button type="submit" className="btn !min-w-auto">SAVE</button>
                            <button className="btn !bg-red-800 !text-white hover:!text-black !min-w-auto">
                              DELETE
                            </button>
                            <button className="btn !bg-blue-800 !text-white hover:!text-black !min-w-auto">
                              CANCEL
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
