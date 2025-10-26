import React from 'react'
import { adminMenu } from '../Constants/Menu'
import { Link, useLocation } from 'react-router-dom'
import DateTimeDisplay from './DateTimeDisplay ';
import NavWrapper from '../components/NavWrapper';
import UlWrapper from '../components/UlWrapper';
import LiWrapper from '../components/LiWrapper';
import LinkWrapper from '../components/LinkWrapper';

export default function NavBar() {
    const location = useLocation();
  return (
      <div className="">
          {/* <h2 className='text-2xl font-medium mb-6'>Dashboard</h2> */}
          {/* <DateTimeDisplay/> */}
          <NavWrapper>
              <UlWrapper>
                  {adminMenu?.map((item, index) => {
                      const isActive = location.pathname === item?.URL;                      return (
                          <LiWrapper key={index}>
                              <LinkWrapper className={` bg-[#00000078] font-medium ${isActive ? '!bg-[#f3d14a] text-black': ''}`} to={item?.URL}>{ item?.Menu }</LinkWrapper>
                          </LiWrapper>
                      )
                  })}
              </UlWrapper>
          </NavWrapper>
    </div>
  )
}
