import React from 'react'
import Banners from './Banners'
import Users from './Users'
import { Outlet } from 'react-router-dom'
import NavBar from '../Ui/NavBar';
import { RxHamburgerMenu } from "react-icons/rx";
import { adminMenu } from '../Constants/Menu';
import {Link} from "react-router-dom"
import { useState } from 'react';
import { IoMdClose } from "react-icons/io";
import { IoNotifications } from "react-icons/io5";
import PagesSearch from '../components/PagesSearch';
import AdminProfile from '../components/AdminProfile';

export default function Home() {
  const [hamburger, setHamburger] = useState(false);
  // const [close, setClose] = useState(false);
  const [profile, setProfile] = useState(false);

  const handleProfile = () => {
    setProfile((prev) => !prev);
  };

  return <section>
      <div className="flex items-center justify-between bg-[#212121] px-6 py-2 fixed top-0 w-full z-3">
        <div className="">
          <h2 className="text-center text-3xl font-bold mt-2 mb-4">
            Dashboard
          </h2>
      </div>
      <PagesSearch/>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex items-center gap-4">
              <div>
                <button className='text-[24px] cursor-pointer'>
                  <IoNotifications/>
                </button>
              </div>
              <div className="w-[48px] h-[48px] cursor-pointer overflow-hidden rounded-full bg-sky-200"
                onClick={handleProfile}
              >
                <img className="w-full h-full object-cover" src="https://scontent.fccu4-2.fna.fbcdn.net/v/t39.30808-1/483998299_1591423048913832_4032113929654774677_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=1d2534&_nc_ohc=QN4TUToapXcQ7kNvwHFLydz&_nc_oc=AdlGPKJipyn0CMB--dnedVVa5A5_w78Xi3susRyGiugnLH_IG-RV7lVCrPWk2-eYO3tAsVTxvstr4EWlRNj4Xjvt&_nc_zt=24&_nc_ht=scontent.fccu4-2.fna&_nc_gid=nf_QICIXrdxnwhuJfV48lw&oh=00_Afab8-DTdZCdhCJeR5L7ohvpVsuBCjzdn8IiYY7wA3f--g&oe=68D37FFD" alt="" />
              </div>
            </div>
            {profile &&
              <div className='absolute top-[130.2%] right-0 bg-[#212121] shadow-md'>
                <AdminProfile/>
              </div>
            }
          </div>
          <div>
            <div className="ml-4">
            <div className="text-[20px] cursor-pointer" id="RxHamburgerMenu"
            >
              {hamburger ? <IoMdClose onClick={(e) => setHamburger(false)} />
              :
              <RxHamburgerMenu onClick={(e) => setHamburger(true)} />}
            </div>
            {/* {hamburger && */}
            <div
              className={`absolute duration-150 transition-all ease delay-150 right-0 top-[100%] h-screen max-w-[300px] w-full p-5 bg-[#313131] shadow-md
              ${hamburger ? "right-0 hidden_body" : "right-[-100%] hidden_body"}`}>
              <ul>
                {adminMenu?.map((menu, index) => (
                  <li key={index} id={`count_${index}`}>
                    <Link to={menu?.URL}>{ menu?.Menu }</Link>
                  </li>
                ))}
             </ul>
            </div>  
            {/* } */}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap">
        <header className="admin_nav h-screen fixed top-19 bg-[#313131] p-4 z">
          <NavBar />
        </header>
        <div className="admin_body !pt-[96px]">
          <Outlet />
        </div>
      </div>
    </section>;
}
