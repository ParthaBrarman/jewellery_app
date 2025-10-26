import React from 'react'
import { Link } from "react-router-dom";

export default function Page404() {
  return <section className="py-20">
      <div className="container">
        <div>
          <div>
            <div className="w-1/2 mx-auto text-center">
              <h5 className="text-[25px] text-red-500 mb-2">404</h5>
              <h4 className="text-[35px] mb-3">Page not found</h4>
              <Link to="/" className="btn">
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>;
}
