import React from "react";
import { FiArrowDownLeft } from "react-icons/fi";
import { Link, Outlet } from "react-router-dom";
import BreadCrumb from "../components/BreadCrumb";

export default function ProductForm() {
  return <div className="p-4 bg-zinc-800 rounded-md mn_admin_body_wrp">
      <div className="">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-1">
            {/* <Link to="/admin/product">
              <FiArrowDownLeft />
            </Link>
            <div className="font-semibold">Product</div> */}
            <BreadCrumb />
          </div>
          <div>
            <Link to="add" className="btn bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Add new Product
            </Link>
          </div>
        </div>
      </div>

      <Outlet />
    </div>;
}
