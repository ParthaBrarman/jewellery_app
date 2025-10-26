import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function Sections() {
  return (
    <div className="mn_admin_body_wrp">
      <div>
        <nav className="bg-[#00000078] mb-4">
          <ul className="!flex-row flex-wrap">
            <li>
              <NavLink
                to="."
                end
                className={({ isActive }) =>
                  `transition-colors font-medium ${isActive
                    ? "text-black !bg-[#f3d14a]"
                    : "hover:text-black hover:!bg-white"}`}
              >
                Banners
              </NavLink>
            </li>
            <li>
              <NavLink
                to="OurProductCategories"
                className={({ isActive }) =>
                  `transition-colors font-medium ${isActive
                    ? "text-black !bg-[#f3d14a]"
                    : "hover:text-black hover:!bg-white"}`}
              >
                Our Product Categories
              </NavLink>
            </li>
            <li>
              <NavLink
                to="faqs"
                 className={({ isActive }) =>
                  `transition-colors font-medium ${isActive
                    ? "text-black !bg-[#f3d14a]"
                    : "hover:text-black hover:!bg-white"}`}
              >
                FAQs
              </NavLink>
            </li>
          </ul>
        </nav>

        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
