import {
  FOOTER_DATA_LINKS,
  FOOTER_DATA_PLATFORMS_LINKS,
} from "../../utils/Helper";
import Icons from "../common/Icons";

const Footer = () => {
  return (
    <div className="w-full mx-auto bg-[#F9F9F9] lg:pt-25 pt-15 flex flex-col lg:gap-25 gap-15 2xl:px-0 xl:px-15 lg:px-10 px-4">
      <div className="max-w-285 w-full mx-auto flex lg:flex-row flex-col lg:gap-0 gap-10 items-center  justify-between">
        <div className="flex flex-col gap-6">
          <a href="#">
            <Icons icon="logo" className="md:h-22.5 md:w-60.5" />
          </a>
          <div className="flex flex-col gap-3 lg:items-start items-center">
            <span className=" text-[#4C4C4C]">Follow on</span>
            <div className="flex gap-2">
              {FOOTER_DATA_PLATFORMS_LINKS.map((link, idx) => (
                <a key={idx} href="">
                  <Icons icon={link} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:gap-20 md:gap-10 gap-10">
          {FOOTER_DATA_LINKS.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h4 className="font-semibold cursor-pointer">{item.heading}</h4>
              {item.tags.map((tag, i) => (
                <a className="w-fit text-[#4c4c4c]" key={i} href="">
                  {tag}
                </a>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-4">
            <h4 className="text-md font-semibold cursor-pointer">Contact</h4>
            <a
              href="mailto: info@jado.com"
              className="flex gap-2 items-center text-md w-fit"
            >
              <Icons icon="email" /> info@jado.com
            </a>
            <a href="tel:+1555123-4567" className="flex gap-2 items-center ">
              <Icons icon="phone" /> +1 (555) 123-4567
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-t-[#1D1F261F] py-4 text-center">
        <span className=" text-[#4C4C4C]">
          © JADO2025. All Rights Reserved.
        </span>
      </div>
    </div>
  );
};

export default Footer;
