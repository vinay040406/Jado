import React, { useEffect, useState } from "react";
import { Dot } from "./common/Icons";
import Button from "./common/Button";
import CountUp from "react-countup";
import Heading from "./common/Heading";

const About = () => {
  const [language, setLanguage] = useState(65);
  const [translators, setTranslators] = useState(250);
  const [experience, setExperience] = useState(15);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setLanguage((prev) => {
  //       if (prev >= 65) {
  //         clearInterval(interval);
  //         return prev;
  //       }
  //       return prev + 1;
  //     });
  //   }, 40);

  //   return () => clearInterval(interval);
  // }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setTranslators((prev) => {
  //       if (prev >= 250) {
  //         clearInterval(interval);
  //         return prev;
  //       }
  //       return prev + 1;
  //     });
  //   }, 10);

  //   return () => clearInterval(interval);
  // }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setExperience((prev) => {
  //       if (prev >= 15) {
  //         clearInterval(interval);
  //         return prev;
  //       }
  //       return prev + 1;
  //     });
  //   }, 160);

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div
      id="about"
      className="max-w-360 mx-auto flex bg-[#F9F9F9] 2xl:px-0 xl:px-15 lg:px-10 px-5 "
    >
      <div className="max-w-285 w-full flex lg:flex-row flex-col lg:pt-0 pt-10 justify-between items-center mx-auto">
        <Heading
          heading={"Your Trusted Partnerin Communication"}
          headingCss={"text-[48px] font-normal "}
          parentCss={"gap-8 max-w-115.25 w-full lg:text-left text-center lg:items-start items-center"}
          desc={
            "For over 15 years, JADO has been bridging language barriers for businesses and individuals worldwide. Our team of 250+ certified translators covers 60+ languages, ensuring your message resonates authentically across cultures."
          }
          descCss={"text-[#4C4C4C]"}
          title={"About Us"}
          titleSibling={<Dot />}
          buttonText={"Learn More"}
          buttonCss={
            " w-fit px-5 py-[13.5px] border border-[#1D1F26] rounded-[12px] duration-300 ease hover:text-white hover:bg-black"
          }
        />
        <div className="flex flex-wrap relative items-center max-w-122.25 w-full my-20 gap-0 h-122.5 ">
          <AboutCircles
            text={"Language"}
            number={language}
            className={"h-47.75 w-47.75 absolute top-[13%] left-[1%]"}
          />
          <AboutCircles
            text={"Expert Translators"}
            number={translators}
            className={"h-72.75 max-w-72.75 w-full absolute top-0 right-0"}
          />
          <AboutCircles
            text={"Years of Experience"}
            number={experience}
            className={"h-58.25 w-58.25 absolute bottom-0 left-0"}
          />
          <AboutCircles
            text={"Support"}
            support={"24/7"}
            className={"h-42 w-42 absolute bottom-[6.5%] right-[18%]"}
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
        <span className="flex gap-1 text-[40px] font-normal">
          <CountUp end={number} duration={3} enableScrollSpy />+
        </span>
      ) : (
        <span className="text-[40px] font-normal">{support}</span>
      )}

      <h4 className="text-[16x] font-normal">{text}</h4>
    </div>
  );
};
