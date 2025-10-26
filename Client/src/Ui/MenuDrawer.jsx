import React from 'react'
import { headerMenu } from '../Constants/Links'
import { Link } from 'react-router-dom'

export const MenuDrawer = () => {
  return (
    <div className='menu_drawer'>
        <div>
            <div>
                <div className='bg-[#FFFFFF] absolute z-10 top-full left-0 max-w-[350px] w-full h-screen px-4 py-8 transition-hidden duration-600 ease-in-out'>
                    <nav>
                        <ul>
                            {headerMenu?.map((drawerMenu, index) => (
                                <li key={index}>
                                    <Link className='py-3 px-4 block hover:bg-[#E689D2] hover:!text-[#ffffff]'
                                        to={drawerMenu?.URL}>{drawerMenu?.Menu}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    </div>
  )
}
