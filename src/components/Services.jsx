import React from "react";
import { Dot } from "./common/Icons";
import TranslationCard from "./common/TranslationCard";

const Services = () => {
  return (
    <div
      id="services"
      className="max-w-285 w-full mx-auto my-37.5 flex flex-col gap-15 2xl:px-0 xl:px-15 lg:px-10 px-5 "
    >
      <div className="flex lg:justify-between lg:flex-row flex-col lg:items-start gap-10 lg:text-left text-center items-center">
        <h1 className="text-[48px] max-w-100.5 font-normal">
          Translation Solutions for Every Need
        </h1>
        <div className="flex gap-[7.5px] items-center text-[#EF7D00] text-base f">
          <Dot />
          <span className="text-base font-semibold">Our Services</span>
        </div>
      </div>
      <span className="w-full border border-[#1D1F26] opacity-10"></span>
      <div className="flex flex-wrap gap-6 justify-center">
        <TranslationCard />
      </div>
    </div>
  );
};

export default Services;
