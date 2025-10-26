import React from "react";
import { Link } from "react-router-dom";
import { TbHome2 } from "react-icons/tb";
import { TbInbox } from "react-icons/tb";
import { HiOutlineChatBubbleBottomCenterText } from "react-icons/hi2";
import { TbActivity } from "react-icons/tb";
import { CiSettings } from "react-icons/ci";
import { TbLogout2 } from "react-icons/tb";

export default function AdminProfile() {
  return <div>
      <div className="admin_profile_details">
        <div className="mb-4">
          <div className="flex items-center gap-4 py-5 px-8 border-b">
            <div className="w-[48px] h-[48px] cursor-pointer overflow-hidden rounded-full bg-sky-200">
              <img className="w-full h-full object-cover" src="https://scontent.fccu4-2.fna.fbcdn.net/v/t39.30808-1/483998299_1591423048913832_4032113929654774677_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=1d2534&_nc_ohc=QN4TUToapXcQ7kNvwHFLydz&_nc_oc=AdlGPKJipyn0CMB--dnedVVa5A5_w78Xi3susRyGiugnLH_IG-RV7lVCrPWk2-eYO3tAsVTxvstr4EWlRNj4Xjvt&_nc_zt=24&_nc_ht=scontent.fccu4-2.fna&_nc_gid=nf_QICIXrdxnwhuJfV48lw&oh=00_Afab8-DTdZCdhCJeR5L7ohvpVsuBCjzdn8IiYY7wA3f--g&oe=68D37FFD" alt="" />
            </div>
            <div className="cursor-pointer">
              <p>Partha Barman</p>
              <p>
                <span>partha@gmail.com</span>
              </p>
            </div>
          </div>
        </div>
        <ul className="list-none flex flex-col gap-4 pb-3 px-8 border-b">
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <TbHome2 />
              </span>Home
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <TbInbox />
              </span>Inbox
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <HiOutlineChatBubbleBottomCenterText />
              </span>Chat
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <TbActivity />
              </span>Activity
            </Link>
          </li>
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <CiSettings />
              </span>
              Account Settings
            </Link>
          </li>
        </ul>
        <ul className="list-none py-3 px-8">
          <li>
            <Link className="flex items-center gap-3 no-underline">
              <span>
                <TbLogout2 />
              </span>Logout
            </Link>
          </li>
        </ul>
      </div>
    </div>;
}
