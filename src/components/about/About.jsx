import React from "react";
import Icons from "../common/Icons";
import CountUp from "react-countup";
import Heading from "../common/Heading";

const About = () => {
  const language = 65;
  const translators = 250;
  const experience = 15;

  return (
    <div
      id="aboutus"
      className="w-full mx-auto flex bg-[#F9F9F9] 2xl:px-0 xl:px-15 lg:px-10 px-4"
    >
      <div className="max-w-285 w-full flex lg:flex-row flex-col lg:pt-0 pt-10 justify-between items-center mx-auto">
        <Heading
          heading={"Your Trusted Partnerin Communication"}
          headingCss={"text-[48px] font-[var(--weight-normal)]"}
          parentCss={
            "gap-8 max-w-115.25 w-full lg:text-left text-center lg:items-start items-center"
          }
          desc={
            "For over 15 years, JADO has been bridging language barriers for businesses and individuals worldwide. Our team of 250+ certified translators covers 60+ languages, ensuring your message resonates authentically across cultures."
          }
          descCss={"text-[#4C4C4C] font-[var(--weight-normal)]"}
          title={"About Us"}
          titleSibling={<Icons icon="dot" />}
          buttonText={"Learn More"}
          buttonCss={
            "w-fit px-5 py-[13.5px] border border-[#1D1F26] rounded-[12px] duration-300 ease hover:text-white hover:bg-black  text-[var(--text-md)] font-[var(--weight-medium)]"
          }
        />

        <div className="flex flex-wrap relative items-center max-w-122.25 w-full my-20 md:h-122.5 flex-col gap-2">
          <AboutCircles
            text={"Language"}
            number={language}
            className="md:h-47.75 h-50 max-w-50 md:max-w-47.75 w-full md:absolute top-[13%] left-[1%] bg-[#FDF6EF]"
          />

          <AboutCircles
            text={"Expert Translators"}
            number={translators}
            className="md:h-72.75 h-50 max-w-50 md:max-w-72.75 w-full md:absolute top-0 right-0 bg-[#FDF6EF]"
          />

          <AboutCircles
            text={"Years of Experience"}
            number={experience}
            className="md:h-58.25 h-50 max-w-50 md:max-w-58.25 w-full md:absolute bottom-0 left-0 bg-[#FDF6EF]"
          />

          <AboutCircles
            text={"Support"}
            support={"24/7"}
            className="md:h-42 h-50 max-w-50 md:max-w-42 w-full md:absolute bottom-[6.5%] right-[18%] bg-[#FDF6EF]"
          />
        </div>
      </div>
    </div>
  );
};

export default About;

export const AboutCircles = ({ className, number, support, text }) => {
  return (
    <div
      className={`flex flex-col gap-0.5 justify-center items-center border border-[#EF7D00] rounded-full ${className}`}
    >
      {number ? (
        <span className="flex gap-1 text-3xl-custom ">
          <CountUp end={number} duration={3} enableScrollSpy />+
        </span>
      ) : (
        <span className="text-3xl-custom">
          {support}
        </span>
      )}

      <h4 className="text-md">
        {text}
      </h4>
    </div>
  );
};
