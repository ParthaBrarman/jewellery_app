import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import './App.css';
import { Header } from './Ui/Header';
import { Footer } from './Ui/Footer';
import Cursor from './Ui/Cursor';
import PrivateRoute from './Components/PrivateRoute';
import ThemeMode from './Snippets/ThemeMode';

const Home = lazy(() => import('./Pages/Home'));
const Product = lazy(() => import('./template/collectionsAll'));
const Brands = lazy(() => import('./Pages/Brands'));
const BestSellers = lazy(() => import('./Pages/BestSellers'));
const AboutUs = lazy(() => import('./Pages/AboutUs'));
const Faqs = lazy(() => import('./Pages/Faqs'));
const WithKstyleON = lazy(() => import('./Pages/WithKstyleON'));
const ContactUs = lazy(() => import('./Pages/ContactUs'));
const SearchResult = lazy(() => import('./Pages/SearchResult'));
const Page404 = lazy(() => import('./Pages/Page404'));
const Login = lazy(() => import('./Pages/Login'));
const Account = lazy(() => import('./Pages/Account'));
const Register = lazy(() => import('./Pages/Register'));
const Cart = lazy(() => import('./Pages/Cart'));


function App() {
  return (
    <>
      <Cursor />
      <ThemeMode/>
      <BrowserRouter>
        <Header />
        <main className='pt-30'>
          <Suspense fallback={<div className='text-center py-20'>...Loading</div>}>
            <Routes>
              <Route path='/collections/all' element={
                <PrivateRoute>
                  <Product />
                </PrivateRoute>
              } />
              <Route path='/brands' element={
                <PrivateRoute>
                  <Brands />
                </PrivateRoute>
              } />
              <Route path='/best-sellers' element={
                <PrivateRoute>
                  <BestSellers />
                </PrivateRoute>
              } />

              <Route path='/' element={<Home />} />
              <Route path='/pages/about-us' element={<AboutUs />} />
              <Route path='/pages/faqs' element={<Faqs />} />
              <Route path='/pages/with-Kstyle-on' element={<WithKstyleON />} />
              <Route path='/pages/contact-us' element={<ContactUs />} />

              <Route path='/pages/search-result' element={<SearchResult />} />
              <Route path='/cart' element={ <Cart/> } />

              <Route path='/register' element={<Register />} />
              <Route path='/login' element={<Login />} />
              <Route path="/account" element={<Account />}/>
              <Route path='*' element={<Page404 />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
