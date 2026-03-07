import { useEffect, useState } from "react";
import Button from "../common/Button";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Icons from "./Icons";

const Navbar = () => {
  const [hamburgerState, setHamburgerState] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (hamburgerState) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "scroll";
    }
  }, [hamburgerState]);
  return (
    <div className="w-full mx-auto fixed bg-white top-0 z-50 scroll-mt-20 2xl:px-0 xl:px-15 lg:px-10 px-4 ">
      <div className="max-w-285 w-full  mx-auto flex justify-between items-center text-[var-(--secondary-color)] py-5 ">
        <a className="z-50" href="#">
          <Icons icon="logo" className="h-12.5 w-33.5" />
        </a>
        <ul
          className={`max-w-157 w-full flex justify-center xl:gap-12 lg:gap-8 md:gap-5 items-center ${hamburgerState ? "show" : ""} menu`}
        >
          {NavLinks.map((link, idx) => (
            <a
              key={idx}
              onClick={() => setActive(link)}
              className={`${active === link ? "active" : ""} ${hamburgerState ? "text-[#ef7d00] font-semibold" : "text-[#4c4c4c]"}`}
              href={`#${link.toLowerCase().replace(/\s+/g, "")}`}
            >
              {link}
            </a>
          ))}
          <Button
            text={"Get a Quote"}
            btnCss={`px-5 py-[13.5px] border rounded-[12px] duration-300 ease 
              ${
                hamburgerState
                  ? "border-transparent bg-[#ef7d00] text-white hover:bg-white hover:text-[#ef7d00] hover:border-[#ef7d00]"
                  : "border-[#1D1F26] hover:text-white hover:bg-black"
              }
                `}
          />
        </ul>
        {hamburgerState ? (
          <RxCross2
            onClick={() => setHamburgerState(!hamburgerState)}
            className="md:hidden flex z-101 text-lg"
          />
        ) : (
          <GiHamburgerMenu
            onClick={() => setHamburgerState(!hamburgerState)}
            className="md:hidden flex z-101 text-lg"
          />
        )}
      </div>
    </div>
  );
};

export default Navbar;

export const NavLinks = ["About Us", "Services", "Subject Areas", "Contact Us"];
