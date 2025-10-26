import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { IoCloseOutline } from "react-icons/io5";
import { FaAngleLeft } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";


export default function ProductList() {
  const URL = "http://localhost:3000/products";
  const [product, setProduct] = useState([]);
  const [loader, setLoader] = useState(true);
  const [active, setAvtive] = useState(false);
  const [searchProduct, setSearchProduct] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    (async () => {
      try {
        const resp = await axios.get(URL);
        setProduct(resp.data);
      } catch (err) {
        console.log("Product Fetch Error", err);
      } finally {
        setLoader(false);
      }
    })();
  }, []);

  const handleSearchInput = (e) => {
    setSearchProduct(e.target.value.toLowerCase());
    
  };

  const filteredProducts = product.filter((item) => {
    const nameMatch = item.name?.toLowerCase().includes(searchProduct);
    const skuMatch = item.sku?.toString().toLowerCase().includes(searchProduct);
    return nameMatch || skuMatch;
  });

  // paginations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const getProduct = filteredProducts.slice(startIndex, endIndex);

  if (loader) {
    return <div className="text-center py-4 font-medium text-gray-600">Loading…</div>;
  }

  return (
    <div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div>
                  <div className="flex mb-4 relative min-h-[45px]">
                    <div className={`w-12 duration-300 delay-200 absolute h-full ease-linear right-0 border-1 ${active ? 'w-full' : ''}`}>
                      <div className={`w-0 duration-300 delay-200 absolute h-full ease-linear right-0 ${active ? 'w-full' : ''}`}>
                        <input type="text" placeholder="Search Your Products...."
                          className="!border-none !h-full"
                          onChange={handleSearchInput}
                          value={searchProduct}
                        />
                      </div>
                      <div className="absolute right-3 top-0 z-1 flex items-center gap-2 h-full">
                        <button className={`cursor-pointer text-[24px] font-normal duration-320 delay-320 scale-0 ${active ? 'scale-100' : ''}`}
                          onClick={() => {
                            setAvtive(false);
                            setSearchProduct('');
                        }}
                        >
                        <IoCloseOutline />
                        </button>
                        <button className="cursor-pointer text-[22px]"
                        onClick={() => setAvtive(true)}
                        >
                        <CiSearch />
                      </button>
                      </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <table className="w-full border border-gray-300 border-collapse">
              <thead className="bg-zinc-800 text-white">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left w-10">
                    <input type="checkbox" className="!w-[20px] cursor-pointer"/>
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Product</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Price</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Category</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Stock</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length > 0 ? (
                  getProduct.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-800 text-gray-200">
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      <input type="checkbox" className="!w-[20px] cursor-pointer"/>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                    <Link to={`update/${item.id}`}>
                      <img src={item?.thumble} alt={item?.productName} className="w-16 h-16 object-cover rounded" />
                    </Link>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                    <Link to={`update/${item.id}`}>
                      {item?.productName}
                    </Link>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">Active</td>
                    <td className="border border-gray-300 px-4 py-2">{item?.regularPrice || "—"}</td>
                    <td className="border border-gray-300 px-4 py-2">{item?.category || "—"}</td>
                      <td className="border border-gray-300 px-4 py-2">{item?.stockQuantity || "_"}</td>
                  </tr>
                ))
                ) : (
                    <tr>
                      <td colSpan="6"
                        className="text-center py-6 text-gray-500 font-medium"
                      >
                       <div className="flex items-center justify-center gap-2">
                        <strong className="text-white">{searchProduct}</strong><span>Not products found</span>
                       </div>
                      </td>
                  </tr>
              )}
              </tbody>
            </table>
            <div className="paginations mt-4">
              <div className="flex items-center gap-3">
                <button className="cursor-pointer"
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <FaAngleLeft />
                </button>
                <ul className="flex items-center gap-3">
                  {[...Array(totalPages)].map((_, index) => (
                    <li key={index}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`cursor-pointer px-2 py-1 rounded ${
                        currentPage === index + 1
                        ? "bg-zinc-900 text-white"
                        : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {index + 1}
                    </li>
                  ))}
                </ul>
                <button className="cursor-pointer"
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                >
                  <FaAngleRight />
                </button>
                <div className="flex gap-2 items-center text-sm text-gray-500">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(endIndex, filteredProducts.length)} of{" "}
                  {filteredProducts.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
