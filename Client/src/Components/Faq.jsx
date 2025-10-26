import React, { useEffect, useState } from "react";
import { getAllAaq } from "../Data/Data";
import RightArrow from "../Snippets/RightArrow";
import axios from "axios";

export default function Faq() {
  const [faq, setFaq] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isActive, setIsActive] = useState(null);
  const [padding, setPadding] = useState({ top: 20, bottom: 20 });

  const API_URL = "http://localhost:5000/api/settings";

  useEffect(() => {
    getAllAaq()
      .then((res) => setFaq(res.data || []))
      .catch((err) => console.error("Faq Fetch Error:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    axios
      .get(`${API_URL}/padding`)
      .then((res) => {
        const data = res.data?.faq || res.data;
        setPadding({
          top: Number(data?.paddingTop ?? data?.padding ?? 20),
          bottom: Number(data?.paddingBottom ?? data?.padding ?? 20),
        });
      })
      .catch((err) => console.error("Padding fetch error:", err));
  }, []);

  return (
    <section
      id="faq_section"
      style={{ paddingTop: `${padding.top}px`, paddingBottom: `${padding.bottom}px` }}
    >
      <div className="container">
        <div className="top_heading_wrp center">
          <h5 className="sub_heading">FAQs</h5>
          <h2 className="cmn_heading">
            Frequently Asked <strong>Questions</strong>
          </h2>
        </div>

        <div className="faq_Blocks relative bg_shape">
          {loading ? (
            <div className="text-center">.........Loading.......</div>
          ) : (
            faq.map((item, i) => (
              <div
                key={i}
                className="faq_block mb-5 border-b pb-5 border-[#E689D2]"
              >
                <div
                  className="questions cursor-pointer flex items-center justify-between gap-[10px]"
                  onClick={() => setIsActive(isActive === i ? null : i)}
                >
                  <h3>{item.questions}</h3>
                  <div
                    className={`transform duration-75 bg-[#E689D2] w-[32px] h-[32px] rounded-full text-white flex items-center justify-center ${
                      isActive === i ? "rotate-[270deg]" : "rotate-90"
                    }`}
                  >
                    <RightArrow />
                  </div>
                </div>
                {isActive === i && <div className="answer">{item.answer}</div>}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
