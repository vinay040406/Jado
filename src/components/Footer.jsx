import React from "react";
import {
  Email,
  Facebook,
  Instagram,
  LinkedIn,
  Logo,
  Phone,
  Twitter,
} from "./common/Icons";

const Footer = () => {
  return (
    <div className="max-w-360 w-full mx-auto bg-[#F9F9F9] pt-25 flex flex-col gap-25 2xl:px-0 xl:px-15 lg:px-10 px-5 ">
      <div className="max-w-285 w-full mx-auto flex lg:flex-row flex-col lg:gap-0 gap-10  items-center justify-between">
        <div className="flex flex-col gap-6 ">
          <Logo className={"h-22.5 w-60.5"} />
          <div className="flex flex-col gap-3 lg:items-start items-center">
            <span className="text-base font-normal test-[#4C4C4C]">
              Follow on
            </span>
            <div className="flex gap-2">
              <a href="">
                <Instagram />
              </a>
              <a href="">
                <Facebook />
              </a>
              <a href="">
                <LinkedIn />
              </a>
              <a href="">
                <Twitter />
              </a>
            </div>
          </div>
        </div>
        <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:gap-20 gap-10 ">
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-semibold cursor-pointer">
              Quick Links
            </h4>
            <a>About us</a>
            <a>Services</a>
            <a>Subject Areas</a>
            <a>Contact us</a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-semibold cursor-pointer">Legal</h4>
            <a>Terms & Conditions</a>
            <a>Privacy Policy</a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-semibold cursor-pointer">Contact</h4>
            <a className="flex gap-2 items-center">
              <Email /> info@jado.com
            </a>
            <a className="flex gap-2 items-center">
              <Phone /> +1 (555) 123-4567
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-t-[#1D1F261F] py-4 text-center">
        <span className="text-[#4C4C4C]">© JADO2025. All Rights Reserved.</span>
      </div>
    </div>
  );
};

export default Footer;
