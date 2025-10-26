import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
import { addToCart, fetchCart } from "../redux/CartSlice";
import Filter from "../Snippets/Filter";

export default function ProductsService() {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);

  useEffect(
() => {
      dispatch(fetchProducts());
      dispatch(fetchCart());
    },
    [dispatch]
  );

  return <section>
      <div className="">
        <div className="list_wrp mb-10 py-6 border-b">
          <div className="container">
            <ul className="flex items-ceter gap-3">
              <li className="text-[#e689d2]">Home</li>
              <li>/</li>
              <li>Products</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="">
        <div class="top_heading_wrp container">
          <h5 class="sub_heading">Collections</h5>
          <h2 class="cmn_heading">
            Our <strong>Products</strong>
          </h2>
        </div>
      </div>
      <Filter/>
      <div className="grid product_wrp grid-cols-5 gap-4 container">
        {products?.map(product =>
          <div key={product?.id} className="cart_wrapper">
            <div className="cart">
              <div className="media">
                <img src={product?.thumble} alt="" />
              </div>
              <div className="">
                <h3>
                  {product?.heading}
                </h3>
                <p>
                  ${product?.price}
                </p>
                <button
                  className="btn"
                  onClick={() => dispatch(addToCart(product))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>;
}
