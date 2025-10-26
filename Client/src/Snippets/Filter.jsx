import React from 'react'

export default function Filter() {
  return <div className="mn_filter pb-10">
      <div className="mn_wrp">
        <div className="container">
          <div className="filter_wrp grid grid-cols-2">
            <div className="flex items-center gap-5">
              <div>
                <h4>Filter:</h4>
              </div>
              <div className="select">
                <select name="" id="" className="border border-[#e689d2] py-1 px-3">
                  <option value="">All</option>
                  <option value="">option 2</option>
                  <option value="">option 3</option>
                  <option value="">option 4</option>
                </select>
              </div>
              <div className="select">
                <select name="" id="" className="border border-[#e689d2] py-1 px-3">
                  <option value="">Brand</option>
                  <option value="">option 2</option>
                  <option value="">option 3</option>
                  <option value="">option 4</option>
                </select>
              </div>
              <div className="select">
                <select name="" id="" className="border border-[#e689d2] py-1 px-3">
                  <option value="">Availability</option>
                  <option value="">option 2</option>
                  <option value="">option 3</option>
                  <option value="">option 4</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-5 justify-end">
              <div>
                <h4>Sort By:</h4>
              </div>
              <div className="select">
                <select name="" id="" className="border border-[#e689d2] py-1 px-3">
                  <option value="">Low to High</option>
                  <option value="">option 2</option>
                  <option value="">option 3</option>
                  <option value="">option 4</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
