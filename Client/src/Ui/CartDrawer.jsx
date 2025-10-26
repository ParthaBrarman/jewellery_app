import React, { useEffect, useState } from "react";
import { RiCloseLargeFill } from "react-icons/ri";
import { banner1 } from "../assets/images";
import { FiPlus } from "react-icons/fi";
import { FaMinus } from "react-icons/fa6";
import { AiFillDelete } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, decrementQuantity, fetchCart, incrementQuantity, removeFromCart } from "../redux/CartSlice";

export const CartDrawer = ({ cartDrawer, setCartDrawer }) => {

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);
  const total = cart.reduce((acc, item) => acc + item.salePrice * item.quantity, 0);

  useEffect(() => {
    dispatch(fetchCart());
  },[dispatch]);

  return <div className="Cart_drawer transition-hidden duration-600 ease-in-out">
      <div>
        <div className="overlay relative">
          <div className={`flex flex-col bg-[#FFFFFF] text-black fixed z-[999999] top-0 right-0 max-w-[350px] w-full h-screen px-6 py-5 transition-hidden duration-600 ease-in-out
            ${cart.length ? "items-start justify-start" : "items-center justify-center"}`}>
            <span className="absolute right-5 top-5 cursor-pointer text-[26px]" onClick={e => setCartDrawer(false)}>
              <RiCloseLargeFill />
            </span>
            <div>
              {cart.length ? <h4 className="text-[25px]">
                    Your Cart is{" "}
                  </h4> : ""}
            </div>
            <div className="my-6 overflow-y-scroll">
              {cart.length ? <div className="text-right mb-2">
                    <h4>
                      TOTAL: Rs. {total.toFixed(2)}
                    </h4>
                  </div> : ""}
              <div className="">
                {cart.length > 0 ? cart.map(item =>
                      <div className="" key={item.id}>
                        <div className="flex gap-3 mb-4">
                          <div className="max-w-[100px] h-[100px] w-full shrink">
                            <img
                              src={item.thumble}
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="">
                              <h4>
                                {item.productName}
                              </h4>
                              <p>
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <p className="text-right">
                              <strong>
                                RS:{" "}
                                {(item.salePrice * item.quantity).toFixed(2)}
                              </strong>
                            </p>
                            <div className="flex items-center gap-2 mt-5">
                              <div className="quantity_wrp flex border px-2">
                                <button
                                  className="text-[20px] cursor-pointer"
                                  onClick={() =>
                                    dispatch(decrementQuantity(item.id))}
                                >
                                  <FaMinus />
                                </button>
                                <input
                                  type="text"
                                  value={item.quantity}
                                  className="!h-[45px] text-center !border-none"
                                />
                                <button
                                  className="text-[20px] cursor-pointer"
                                  onClick={() =>
                                    dispatch(incrementQuantity(item.id))}
                                >
                                  <FiPlus />
                                </button>
                              </div>
                              <button
                                className="flex items center justify-center cursor-pointer"
                                onClick={() =>
                                  dispatch(removeFromCart(item.id))}
                              >
                                <AiFillDelete />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : <div className="flex items-center justify-center flex-col gap-4">
                      <h4 className="text-[25px]">Your Cart is Empty!</h4>
                      <Link to="/collections/all" className="btn">
                        Continue
                      </Link>
                      <Link to="/login" className="underline">
                        Please Login
                      </Link>
                    </div>}
              </div>
            </div>
            <div className="w-full mt-auto">
              <Link className="btn !w-full">Check Out..</Link>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
