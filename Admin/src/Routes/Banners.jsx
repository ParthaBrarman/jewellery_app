import React, { useState, useEffect } from "react";
import axios from "axios";
import { useToaster } from "../Ui/ToasterContext";
import { GrClose } from "react-icons/gr";


export default function Banners() {
  const [formData, setFormData] = useState({
    subHeading: "",
    heading: "",
    discription: "",
    image: ""
  });
  const [banners, setBanners] = useState([]);
  const [editId, setEditId] = useState(null);
  const [addNewBnr, setAddNewBnr] = useState(false);
  // const { showToast } = useToaster();

  // Fetch all banners
  const fetchBanners = async () => {
    try {
      const res = await axios.get("http://localhost:3000/indexBanner");
      setBanners(res.data);
    } catch (err) {
      console.error("Error fetching banners:", err);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // Handle input change
  const handleChange = e => {
    const { name, value, files, type } = e.target;

    if (type === "file" && files[0]) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result })); // store base64
      };
      reader.readAsDataURL(file);
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Save banner
  const handleSubmit = async e => {
    e.preventDefault();
    // if (!formData.subHeading || !formData.heading || !formData.discription) {
    //   console.log("All fields are required!");
    //   alert("All fields are required!");
    //   // showToast("All fields are required!");
    //   return;
    // }

    try {
      const newData = {
        subHeading: formData.subHeading,
        heading: formData.heading,
        discription: formData.discription,
        image: formData.image || ""
      };

      if (editId) {
        await axios.put(`http://localhost:3000/indexBanner/${editId}`, newData);
        alert("Banner updated successfully!");
        setEditId(null);
      } else {
        await axios.post("http://localhost:3000/indexBanner", newData);
        alert("Banner added successfully!");
      }

      setFormData({ subHeading: "", heading: "", discription: "", image: "" });
      setAddNewBnr(false);
      fetchBanners();
    } catch (error) {
      console.error("Error saving banner:", error);
      alert("Failed to save banner!");
    }
  };

  // Edit banner
  const handleEdit = banner => {
    setFormData({
      subHeading: banner.subHeading,
      heading: banner.heading,
      discription: banner.discription,
      image: banner.image
    });
    setEditId(banner.id);
  };

  // Delete banner
  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this banner?")) return;
    try {
      await axios.delete(`http://localhost:3000/indexBanner/${id}`);
      alert("Banner deleted successfully!");
      fetchBanners();
    } catch (err) {
      console.error("Error deleting banner:", err);
      alert("Failed to delete banner!");
    }
  };

  return <div className="">
      {/* Banner list */}
      <div className="">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-4xl">All Banners</h3>
          <button className="btn" onClick={() => {
              setEditId(null);
              setFormData({ subHeading: "", heading: "", discription: "", image: "" });
              setAddNewBnr(true);
            }}>
            Add New Banner!
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {banners.map(banner =>
            <div
              key={banner.id}
              className="bg-[#000000] p-4 rounded flex flex-col justify-between shadow-md"
            >
              <div
                className="mb-4 flex flex-wrap gap-9 cursor-pointer h-full"
                onClick={() => handleEdit(banner)}
              >
                <div className="w-full flex-shrink-0 h-full">
                  {banner.image &&
                    <img
                      src={banner.image}
                      alt={banner.heading}
                      className="w-full border h-full object-cover rounded mt-auto"
                    />}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-2xl mb-1">
                    {banner.subHeading}
                  </h4>
                  <h2 className="text-3xl mb-2">
                    {banner.heading}
                  </h2>
                  <p>
                    {banner.discription}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-0 justify-between">
                <button
                  className="bg-blue-500 px-3 py-1 rounded cursor-pointer w-50"
                  onClick={() => handleEdit(banner)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 px-3 py-1 rounded cursor-pointer w-50"
                  onClick={() => handleDelete(banner.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {(editId !== null || addNewBnr) && <form onSubmit={handleSubmit} className="bg-[#000000a3] fixed top-0 left-0 bottom-0 right-0 w-full">
          <div className="flex flex-wrap gap-4 justify-center">
            {/* Form */}
            <div className="w-full  overflow-auto my-[100px] p-4 bg-[#313131] right-0 top-19  max-w-[500px]">
          <div className="ml-auto text-black flex items-center justify-center mb-3 cursor-pointer z-50 w-[40px] h-[40px] bg-white rounded-full"
            onClick={() => {
                  setEditId(null);
                  setAddNewBnr(false);
                }}>
                <GrClose />
              </div>
              <div className="text-right mb-4 flex items-center justify-between">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-2xl">
                    {editId ? "Edit Banner" : "Add Banner"}
                  </div>
                </div>
                <button className="btn" type="submit">
                  {editId ? "Update" : "Save"}
                </button>
              </div>
              <div className="mb-3">
                <label className="w-full block mb-2">Sub Heading</label>
                <input type="text" name="subHeading" placeholder="Sub Heading" value={formData.subHeading} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label className="w-full block mb-2">Heading</label>
                <input type="text" name="heading" placeholder="Heading" value={formData.heading} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label className="w-full block mb-2">Description</label>
                <input type="text" name="discription" placeholder="Description" value={formData.discription} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label className="w-full block mb-2">Image</label>
                <input type="file" name="image" onChange={handleChange} />
              </div>
            </div>

            {/* Preview */}
            {/* <div className="flex-1 bg-[#000000a3] p-4">
            <div className="text-3xl mb-4 font-bold underline">Preview</div>
            <p className="mb-2">
              <strong className="text-xl">
                Sub Heading:
              </strong> {formData.subHeading || "—"}
            </p>
            <p className="mb-2">
              <strong className="text-xl">
                Heading:
              </strong> {formData.heading || "—"}
            </p>
            <p className="mb-2">
              <strong className="text-xl">
                Description:
              </strong> {formData.discription || "—"}
            </p>
            <div className="mt-4">
              {formData.image && <img src={formData.image} alt="Preview" className="max-w-full border rounded" />}
            </div>
          </div> */}
          </div>
        </form>}
    </div>;
}
