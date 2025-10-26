import React from "react";
import { footerOneMenu, footerThreeoMenu, footerTwoMenu } from "../Constants/Links";
import { Link, useLocation } from "react-router-dom";
import '../Styles/Footer.css';
import { PaymentImg } from "../assets/images";

export const Footer = () => {
  const location = useLocation();
  return (
    <footer className="pt-20 pb-4 bg-black text-white">
      <div className="container">
          <div className="footer_top pb-15">
            <div className="footer_blocks_wrp flex flex-wrap">
              <div className="footer_block footer_block_1">
                <div className="newsletter">
                  <div className="txt_wrp mb-4">
                    <h2><span>Get Exclusive </span>Offers And Updates</h2>
                  </div>
                  <div className="newsletter_wrp">
                    <form action="">
                      <div>
                        <div>
                          <input type="text" placeholder="Enter email address"
                            className="border-1 !h-[46px] outline-none px-4 py-3 max-w-[280px] w-full"
                          />
                          <button className="btn !h-[46px] !min-w-[100px] !bg-white !text-black hover:!bg-[#E689D2]" type="submit" disabled>Sign Up</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="footer_block footer_block_2">
                <h3>Company</h3>
                <ul>
                  {footerOneMenu?.map((item, index) => {
                    const {Menu, URL} = item;
                    const isActive = location.pathname === URL;
                    return(
                        <li key={index}>
                            <Link className={`${isActive ? 'text-[#E689D2]' : ''}`} to={URL}>{Menu}</Link>
                        </li>
                    )
                  })}
                </ul>
              </div>
              <div className="footer_block footer_block_3">
                <h3>Support</h3>
                <ul>
                  {footerTwoMenu?.map((item, index) => {
                    const {Menu, URL} = item;
                    const isActive = location.pathname === URL;
                    return(
                        <li key={index}>
                            <Link className={`${isActive ? 'text-[#E689D2]' : ''}`} to={URL}>{Menu}</Link>
                        </li>
                    )
                  })}
                </ul>
              </div>
              <div className="footer_block footer_block_4">
                <h3>Follow Us On</h3>
                <ul>
                  {footerThreeoMenu?.map((item, index) => {
                    const {Menu, URL} = item;
                    const isActive = location.pathname === URL;
                    return(
                        <li key={index}>
                            <Link className={`${isActive ? 'text-[#E689D2]' : ''}`} to={URL}>{Menu}</Link>
                        </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
      </div>
      <div className="footer_bottom pt-4 border-t-1">
        <div className="container footer_bottom_wrp flex justify-between items-center">
          <div className="left">
            Copyright © 2025 kstyleon. All Right Reserved.
          </div>
          <div className="right">
            <div className="payment_cart_wrp">
              <img src={PaymentImg} alt="payment_icons" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
