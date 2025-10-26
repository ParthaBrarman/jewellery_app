import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import axios from "axios";

export default function Faqs() {
  const [inputData, setInputData] = useState({
    questions: "",
    answer: ""
  });

  const handleInput = e => {
    const { name, value } = e.target;
    setInputData(prev => ({ ...prev, [name]: value }));
  };

  const [getFaqdata, setGetFaqdata] = useState([]);
  const [editId, setEtidId] = useState(null);

  useEffect(() => {
    const fetchFaq = async () => {
      try {
        const res = await axios.get("http://localhost:3000/faqs");
        setGetFaqdata(res.data);
        console.log("fetch Done");
      } catch (err) {
        console.log("Faq Fetch Error: ", err);
      }
    };
    fetchFaq();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!inputData.answer || !inputData.questions) {
      alert("All field Are Required...");
      return;
    }
    try {
      if (editId) {
        const res = await axios.patch(
          `http://localhost:3000/faqs/${editId}`,
          inputData
        );
        setGetFaqdata(prev =>
          prev.map(faq => (faq.id === editId ? res.data : faq))
        );
        setEtidId(null);
        alert("FAQ Updated successfully..");
      } else {
        const res = await axios.post("http://localhost:3000/faqs", inputData);
        setGetFaqdata(prev => [...prev, res.data]);
        alert("Faq Added Successfully...");
      }
      setInputData({ questions: "", answer: "" });
    } catch (err) {
      console.error("Error submitting FAQ:", err);
    }
  };

  const handleEdit = faq => {
    setInputData({ questions: faq.questions, answer: faq.answer });
    setEtidId(faq.id);
  };

  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await axios.delete(`http://localhost:3000/faqs/${id}`);
      setGetFaqdata(prev => prev.filter(faq => faq.id !== id));
      alert("FAQ Deleted successfully..");
    } catch (err) {
      console.error("Error deleting FAQ:", err);
    }
  };

  // 🔹 Padding Top & Bottom States
  const [paddingTop, setPaddingTop] = useState(20);
  const [paddingBottom, setPaddingBottom] = useState(20);

  const API_URL = "http://localhost:5000/api/settings";

  // Load current padding from backend
  useEffect(() => {
    axios
      .get(`${API_URL}/padding`)
      .then(res => {
        setPaddingTop(res.data.paddingTop || 20);
        setPaddingBottom(res.data.paddingBottom || 20);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  // Update paddingTop
  const handlePaddingTop = async val => {
    setPaddingTop(val);
    try {
      await axios.post(`${API_URL}/padding`, {
        paddingTop: val,
        paddingBottom
      });
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // Update paddingBottom
  const handlePaddingBottom = async val => {
    setPaddingBottom(val);
    try {
      await axios.post(`${API_URL}/padding`, {
        paddingTop,
        paddingBottom: val
      });
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return <div className="">
      <form onSubmit={handleSubmit} className="overflow-auto order-2 max-w-[300px] w-full fixed right-0 h-screen top-19 bg-[#212121] p-4">
        <div className="mb-4">
          <input type="text" placeholder="questions..." name="questions" value={inputData.questions} onChange={handleInput} />
        </div>
        <div className="mb-4">
          <input type="text" placeholder="answer...." name="answer" value={inputData.answer} onChange={handleInput} />
        </div>
        <div className="text-right">
          <button type="submit" className="btn">
            {editId ? "Update" : "Save"}
          </button>
        </div>

        {/* 🔹 Padding Control */}
        <div className="mt-5">
          <h2 className="text-xl font-bold mb-2">Section Padding</h2>

          {/* Padding Top */}
          <label className="mb-1 text-sm flex items-center justify-between">
            Padding Top <strong>{paddingTop}px</strong>
          </label>
          <input type="range" min="0" max="100" value={paddingTop} onChange={e => handlePaddingTop(Number(e.target.value))} className="w-full accent-blue-600 !p-0" />

          {/* Padding Bottom */}
          <label className="mt-1 mb-2 text-sm flex items-center justify-between">
            Padding Bottom <strong>{paddingBottom}px </strong>
          </label>
          <input type="range" min="0" max="100" value={paddingBottom} onChange={e => handlePaddingBottom(Number(e.target.value))} className="w-full accent-blue-600 !p-0" />
        </div>
      </form>

      <div className="w-[70%]">
        <ul className="grid grid-cols-2 gap-3">
          {getFaqdata.map((faq, index) =>
            <li
              key={index}
              onClick={() => handleEdit(faq)}
              className="break-all p-4 cursor-pointer bg-gray-800 rounded-lg"
            >
              <h4 className="text-[20px] mb-1">
                {faq.questions}
              </h4>
              <h4>
                {faq.answer}
              </h4>
              <div className="action_wrp mt-5 flex items-center gap-4 justify-end">
                <button
                  className="cursor-pointer text-[20px]"
                  onClick={() => handleEdit(faq)}
                >
                  <FaEdit />
                </button>
                <button
                  className="cursor-pointer text-[20px]"
                  onClick={() => handleDelete(faq.id)}
                >
                  <AiFillDelete />
                </button>
              </div>
            </li>
          )}
        </ul>
      </div>
    </div>;
}
