import React, { useEffect } from "react";
import assets from "../assets/assets/assets";
import { useState } from "react";
import ThemeTogglebtn from "./ThemeTogglebtn";

const Navbar = ({ theme, settheme }) => {
const [sidebaropen,setsidebaropen] = useState(false)

  return (
    <div
      className="flex justify-between items-center px-4
      sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 
      backdrop-blur-xl font-medium bg-white dark:bg-gray-900/70"
    >
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        alt="Logo"
        className="w-32 sm:w-40  mt-[-700px] sm:mt-0"
      />
      <div className={`text-gray-700 dark:text-white sm:text-sm ${!sidebaropen?
      'max-sm:w-0 overflow-hidden ' : 'max-sm:w-60 max-sm:pl-10'} max-sm:me-[-120px]
      max:sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full
      max-sm:flex-col max-sm:bg-primary max-sm:text-white 
      max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>
       
          <img src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon} 
        onClick={()=> setsidebaropen(!sidebaropen)} className="w-8 absolute top-3  right-18   sm:hidden" />
        <a href="#" onClick={()=> setsidebaropen(false)} className="sm:hover:border-b">Home</a>
        <a href="#service" onClick={()=> setsidebaropen(false)} className="sm:hover:border-b">Services</a>
        <a href="#our-work" onClick={()=> setsidebaropen(false)} className="sm:hover:border-b">Our Work</a>
        <a href="#contact-us" onClick={()=> setsidebaropen(false)} className="sm:hover:border-b">Contact Us</a>

      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeTogglebtn theme={theme} settheme={settheme}/>
      
        <a href="" className="text-sm max-sm:hidden flex
        items-center gap-2 bg-primary text-white px-6 py-2 rounded-full
        cuesor-pointer hover:scale-103 transition-all">
            connect <img src={assets.arrow_icon} width={14}/>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
