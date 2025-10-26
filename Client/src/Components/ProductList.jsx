import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
import { addToCart } from "../redux/CartSlice";
import AddCartWishlist from "../Snippets/AddCartWishlist";


export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);


  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const getProduct =  products.slice(0, 4);


  return <section id={`../Components/ProductList.jsx`}>
      <div className="mn_wrp pt-20">
        <div className="container">
          <div className="" />
          <div className="product_wrp grid grid-cols-4 gap-4 relative bg_shape">
            {getProduct.map((product, index) =>
              <div className="product_cart" key={index}>
                <div className="hoverSlideEffect card_wrp bg-white text-black h-full overflow-hidden">
                  <div className="card_iner relative">
                    <div className="media relative top-0 left-0 w-full pb-[100%] overflow-hidden">
                      <img
                        src={product.thumble}
                        alt={product.productName}
                        className="absolute top-0 left-0 ring-0 bottom-0 w-full h-full object-cover"
                      />
                    </div>
                    <AddCartWishlist
                      addToCart={addToCart}
                      dispatch={dispatch}
                      product={product}
                    />
                  </div>
                  <div className="product_info p-4">
                    <div className="head_dsc_wrp">
                      <h3>
                        {product.productName}
                      </h3>
                      <div className="mb-2">
                        {product.description}
                      </div>
                    </div>
                    <div className="price_container">
                      <div className="price flex items-center gap-2">
                        <span className="regularPrice price_item">
                          <s>
                            {product.regularPrice}
                          </s>
                        </span>
                        <span className="salePrice price_item">
                          {product.salePrice}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>;
}
