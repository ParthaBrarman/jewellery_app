// Processing Section
import React, { useEffect, useState } from "react";
// import { getAllProcessingDta } from "../Data/Data";
import axios from "axios";

export default function Processing() {
  const [processing, setProcessing] = useState([]);
  const [loader, setLoader] = useState(true);

  const fetchProcessing = async () => {
    try {
      const res = await axios.get("http://localhost:3000/processing");
      console.log("API Response:", res);
      setProcessing(res.data || res || []);
        // setProcessing(res.data || []); // ensure fallback
    } catch (err) {
      console.error("Processing Fetch Error:", err);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchProcessing();
  }, []);

    // console.log("processing", processing);
    

  return <section className="py-30 mb-20 processing_sec">
      <div className="container">
        {/* Top section */}
        <div className="top_wrp mb-10 text-center">
          <h4 className="sub_heading">How It Works</h4>
          <h2 className="mb-3">
            Our Wholesale <strong>Processing</strong>
          </h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            faucibus velit non arcu venenatis lacinia. Aenean ut leo ac nibh
            imperdiet lobortis. Vivamus aliquet neque efficitur tempor porta.
          </p>
        </div>

        {/* Loader / Cards */}
        {loader ? <p className="text-center">
              .......Loading............
            </p> : processing.length > 0 ? <div className="card_wrp grid grid-cols-1 md:grid-cols-4 gap-6">
                {processing.map((item, index) =>
                  <div
                    key={item.id || index}
                    className="card processing_card px-4 py-6"
                  >
                    <div className="icon mb-3 bg-[#E689D2] flex items-center justify-center w-[60px] h-[60px] rounded-full mx-auto">
                      <img
                        src={item.icon || "/placeholder-icon.png"}
                        alt={item.heading || "Processing step"}
                        className="mx-auto"
                      />
                    </div>
                    <div className="info text-center">
                      <h4 className="font-semibold text-lg">
                        {item.heading}
                      </h4>
                      <p className="">
                        {item.para}
                      </p>
                    </div>
                  </div>
                )}
              </div> : <p className="text-center text-gray-500">
                No processing data available.
              </p>}
      </div>
    </section>;
}
