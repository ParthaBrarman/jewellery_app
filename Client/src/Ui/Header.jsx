import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { headerMenu } from '../Constants/Links'
import { MainSearch } from './MainSearch'
// import CountriesApp from '../App/CountriesApp'
import '../Styles/Header.css';
import { RxHamburgerMenu } from "react-icons/rx";
import { RiCloseLargeFill } from "react-icons/ri";
import { MenuDrawer } from './MenuDrawer'
import { CartDrawer } from './CartDrawer'
import { PopupSearch } from './PopupSearch'
import Bkp from '../App/Bkp'
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../redux/CartSlice';
import NavTagWrapper from '../Components/NavTagWrapper';
import UlTagWrapper from '../Components/UlTagWrapper';
import LiTagWrapper from '../Components/LiTagWrapper';
import LinkTagWrapper from '../Components/LinkTagWrapper';



export const Header = () => {
  const [menuDrawer, setMenuDrawer] = useState(false);
  const [cartDrawer, setCartDrawer] = useState(false);
  const [popupsearch, setPopupSearch] = useState(false);
  const location = useLocation();

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  // console.log(cart);
  

  return (
    <div className='header_wrp fixed w-full bg-[#2e2a28] top-0 left-0 w-ful z-20'>
        <header className='header'>
            {menuDrawer && <MenuDrawer/>}
            {cartDrawer && <CartDrawer cartDrawer={cartDrawer} setCartDrawer={setCartDrawer}/>}
            <div>
              <div className='container header_top flex items-center justify-between py-[15px]'>
                <div className="logo">
                    <Link to="/">
                        <span className='text-3xl font-medium'>ShoppingOn...</span>
                    </Link>
                </div>
                <div className='header_search ml-auto mr-6 max-w-[450px] w-full'>
                    <MainSearch/>
                </div>
                <div className='header_icons flex items-center gap-6'>
                  <Link to='/login' className='btn !bg-[#E689D2] hover:!bg-[#EFBF04]'>Whole Seller Login</Link>
                  <div className='country_app'>
                    <Bkp/>
                  </div>
                  <div className='popup_search'>
                    <span className='cursor-pointer' onClick={(e) => setPopupSearch(true)}>
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z" stroke="#222222" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                      </svg>
                    </span>
                    {popupsearch && <PopupSearch popupsearch={popupsearch} setPopupSearch={setPopupSearch}/>}
                  </div>
                  <Link className='text-white'>
                    <svg width="24" height="24" viewBox="0 0 32 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.66668 0.555664C10.1681 0.579017 11.6367 0.998135 12.9243 1.77069C14.2119 2.54325 15.2729 3.64189 16 4.95566C16.7272 3.64189 17.7881 2.54325 19.0757 1.77069C20.3633 0.998135 21.8319 0.579017 23.3333 0.555664C25.7268 0.659652 27.9817 1.70667 29.6056 3.46797C31.2295 5.22928 32.0903 7.5617 32 9.95566C32 16.0183 25.6187 22.6397 20.2667 27.129C19.0717 28.1332 17.5609 28.6837 16 28.6837C14.4392 28.6837 12.9283 28.1332 11.7333 27.129C6.38135 22.6397 1.52588e-05 16.0183 1.52588e-05 9.95566C-0.0903206 7.5617 0.770493 5.22928 2.39439 3.46797C4.01829 1.70667 6.27327 0.659652 8.66668 0.555664ZM13.4467 25.089C14.1614 25.6908 15.0657 26.0209 16 26.0209C16.9344 26.0209 17.8387 25.6908 18.5533 25.089C25.404 19.341 29.3333 13.8263 29.3333 9.95566C29.4245 8.26862 28.8449 6.61397 27.7209 5.3526C26.5969 4.09122 25.0197 3.32546 23.3333 3.22233C21.647 3.32546 20.0698 4.09122 18.9458 5.3526C17.8218 6.61397 17.2422 8.26862 17.3333 9.95566C17.3333 10.3093 17.1929 10.6484 16.9428 10.8985C16.6928 11.1485 16.3536 11.289 16 11.289C15.6464 11.289 15.3073 11.1485 15.0572 10.8985C14.8072 10.6484 14.6667 10.3093 14.6667 9.95566C14.7578 8.26862 14.1782 6.61397 13.0542 5.3526C11.9302 4.09122 10.353 3.32546 8.66668 3.22233C6.98033 3.32546 5.40316 4.09122 4.27917 5.3526C3.15517 6.61397 2.57553 8.26862 2.66668 9.95566C2.66668 13.8263 6.59601 19.341 13.4467 25.0837V25.089Z" fill="currentColor"/>
                    </svg>
                  </Link> 
                  <Link onClick={(e)=> setCartDrawer(true)} className='cart_icon text-white relative'>
                    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.94667 5.2H23.232C25.0693 5.2 26.396 6.89333 25.892 8.59733L23.6867 16.064C23.3467 17.2107 22.2613 18 21.0267 18H8.816C7.58 18 6.49333 17.2093 6.15467 16.064L2.94667 5.2ZM2.94667 5.2L2 2M20 26C20.5304 26 21.0391 25.7893 21.4142 25.4142C21.7893 25.0391 22 24.5304 22 24C22 23.4696 21.7893 22.9609 21.4142 22.5858C21.0391 22.2107 20.5304 22 20 22C19.4696 22 18.9609 22.2107 18.5858 22.5858C18.2107 22.9609 18 23.4696 18 24C18 24.5304 18.2107 25.0391 18.5858      25.4142C18.9609 25.7893 19.4696 26 20 26ZM9.33333 26C9.86377 26 10.3725 25.7893 10.7475 25.4142C11.1226 25.0391 11.3333 24.5304 11.3333 24C11.3333 23.4696 11.1226 22.9609 10.7475 22.5858C10.3725 22.2107 9.86377 22 9.33333 22C8.8029 22 8.29419 22.2107 7.91912 22.5858C7.54405 22.9609 7.33333 23.4696 7.33333 24C7.33333 24.5304 7.54405 25.0391 7.91912 25.4142C8.29419 25.7893 8.8029 26 9.33333 26Z" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <span className='cart-bubble'>{ cart.length || 0 }</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className='header_list border-b border-b-zinc-200 py-[15px] border-t' style={{ borderTopColor: 'rgba(34, 34, 34, 0.10)' }}>
              <div className='max-w-[1200px] px-[15px] w-full mx-auto relative'>
                <NavTagWrapper className='header_nav'>
                    <UlTagWrapper className='flex items-center gap-[70px] justify-center'>
                        {headerMenu?.map((menu, index) => {
                            const {Menu, URL} = menu;
                            const isActive = location.pathname === URL;
                            return(
                              <LiTagWrapper key={index}>
                                  <LinkTagWrapper className={`${isActive ? 'text-[#E689D2]' : ''}`} to={URL}>{Menu}</LinkTagWrapper>
                              </LiTagWrapper>
                            )
                        })}
                    </UlTagWrapper>
                </NavTagWrapper>
                <div className='hamburger absolute left-[15px] py-2 cursor-pointer lg:hidden'>
                  {menuDrawer ? (
                    <span className='cursor-pointer text-[30px]'
                      onClick={(e) => setMenuDrawer(false)}
                    >
                        <RiCloseLargeFill />
                    </span>
                  ):(
                    <span className='text-[30px] flex items-center justify-center'
                      onClick={(e) => setMenuDrawer(true)}
                    >
                      <RxHamburgerMenu/>
                    </span>
                    )}
                </div>
              </div>
            </div>
        </header>
    </div>
  )
}
