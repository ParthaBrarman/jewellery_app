import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import OurProductCategories from './Routes/OurProductCategories';


const Home = lazy(() => import('./Routes/Home'));
const Banners = lazy(() => import('./Routes/Banners'));
const Users = lazy(() => import('./Routes/Users'));
const Faqs = lazy(() => import('./Routes/Faqs'));
const Product = lazy(() => import('./Routes/ProductForm'));
const Settings = lazy(() => import('./Routes/Settings'));

import Dashboard from "./Routes/Dashboard";
import ProductAdd from "./Routes/ProductAdd";
import ProductList from "./Routes/ProductList";
import ProductUpdate from './Routes/ProductUpdate';
import Collections from './Routes/Collections';
import Blogs from './Routes/Blogs';
import Sections from './Routes/Sections';
import Pages from './Routes/Pages';

export default function App() {
  return <BrowserRouter>
      <div className="">
        <main className="col-span-4">
          <Suspense fallback={<div className="text-center fixed top-0 left-0 right-0 bottom-0 w-full h-full">
                Loading.....
              </div>}>
            <Routes>
              <Route path="/" element={<Home />}>
                <Route index element={<Dashboard />} />

                <Route path="/admin/product" element={<Product />}>
                  <Route index element={<ProductList />} />
                  <Route path="add" element={<ProductAdd />} />
                  <Route path="update/:id" element={<ProductUpdate />} />
                </Route>

                <Route path="/admin/collections" element={<Collections />} />
                <Route path="/admin/blogs" element={<Blogs />} />

                <Route path="/admin/users" element={<Users />} />

                <Route path="/admin/sections" element={<Sections />}>
                  <Route index element={<Banners />} />
                  <Route path="OurProductCategories" element={<OurProductCategories />} />
                  <Route path="faqs" element={<Faqs />} />
                </Route>
                
                <Route path="/admin/pages" element={<Pages />} />

                <Route path="/admin/settings" element={<Settings />} />
              </Route>
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>;
}
