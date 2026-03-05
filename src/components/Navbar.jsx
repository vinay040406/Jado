import React, { useEffect, useState } from "react";
import { Logo } from "./common/Icons";
import Button from "./common/Button";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [hamburgerState, setHamburgerState] = useState(false);

  useEffect(() => {
    if (hamburgerState) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "scroll";
    }
  }, [hamburgerState]);
  return (
    <div className="max-w-360 w-full mx-auto sticky bg-white top-0 z-50 scroll-mt-20 2xl:px-0 xl:px-15 lg:px-10 px-5 ">
      <div className="max-w-285 w-full  mx-auto flex justify-between items-center text-[var-(--secondary-color)] py-5 ">
        <Logo className={"h-12.5 w-33.5"} />
        <ul
          className={`max-w-157 w-full flex justify-center xl:gap-12 lg:gap-8 md:gap-5 items-center ${hamburgerState ? "show" : ""} menu`}
        >
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#subjectAreas">Subject Areas</a>
          <a href="#contact">Contact us</a>
          <Button
            text={"Get a Quote"}
            btnCss={
              "px-5 py-[13.5px] border border-[#1D1F26] rounded-[12px] duration-300 ease hover:text-white hover:bg-black"
            }
          />
        </ul>
        {hamburgerState ? (
          <RxCross2
            onClick={() => setHamburgerState(!hamburgerState)}
            className="md:hidden flex z-101"
          />
        ) : (
          <GiHamburgerMenu
            onClick={() => setHamburgerState(!hamburgerState)}
            className="md:hidden flex z-101"
          />
        )}
      </div>
    </div>
  );
};

export default Navbar;
