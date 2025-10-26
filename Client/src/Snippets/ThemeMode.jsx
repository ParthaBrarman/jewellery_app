import React, { useState } from 'react'
import { BsMoonStarsFill } from "react-icons/bs";

export default function ThemeMode({}) {
    // const [themeMode, setThemeMode] = useState("black");
    return <div className="text-[#000000] text-[30px] fixed right-[20px] bottom-[20px] w-[60px] h-[60px] rounded-full flex items-center justify-center z-4 bg-[#EFBF04] cursor-pointer">
        <BsMoonStarsFill />
      </div>;
};
