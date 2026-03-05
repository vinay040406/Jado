import React, { useState } from "react";
import Navbar from "./Navbar";
import Heading from "./common/Heading";
import { Professional, WorldMap } from "./common/Icons";
import Form from "./common/Form";

export const Hero = () => {
  return (
    <div className="flex flex-col xl:h-202.5">
      <Navbar />
      <div className="w-full max-w-360 m-auto relative mt-25 ">
        <div className=" bg-[linear-gradient(to_right,#FEFEFE00,#FEFEFE00),url('/Images/HeroBgImage.webp')] bg-cover bg-center 202.5 w-full max-w-360 flex justify-center 2xl:px-0 xl:px-15 lg:px-10 px-5 items-center ">
          <div className="flex lg:flex-row  flex-col lg:gap-0 md:gap-30  gap-15 justify-between items-center lg:text-left text-center lg:mb-42 mb-30 lg:h-113 max-w-285 w-full">
            <div className="max-w-120.25">
              <Heading
                parentCss={"lg:h-93 lg:items-start items-center"}
                title={"Professional Translation Services"}
                titleCss={
                  "bg-[#EF7D0014] w-fit py-2 px-4 rounded-[100px] lg:mb-0 mb-5 "
                }
                heading={"Breaking Language Barriers Across the Whole World"}
                headingCss={"text-[64px] font-normal"}
                desc={
                  "Breaking language barriers with precision, expertise, and cutting-edge technology. We deliver accurate translations across 100+ languages, tailored to your industry needs."
                }
                buttonText={"Get Started Free"}
                buttonCss={
                  "w-fit mt-8 px-5 py-[13.5px]  rounded-[12px] bg-black text-white duration-300 ease hover:text-black hover:bg-transparent hover:border"
                }
                titleSibling={<Professional />}
              />
            </div>
            <Form
              parentCss={"max-w-105 w-full"}
              formCss={" w-full"}
              title={"Let’s talk! 👋"}
              inputCss={
                "px-4 py-3 rounded-[12px] bg-[#f9f9f9] outline-[#ef7d00] "
              }
              titleCss={"text-base font-semibold"}
              textareaCss={"h-[131px] outline-[#ef7d00]"}
              fields={[
                { type: "text", placeholder: "Your Name", name: "username" },
                { type: "email", placeholder: "Your Email", name: "email" },
                {
                  type: "textarea",
                  placeholder: "I’m looking for...",
                  name: "message",
                },
              ]}
              buttonText={"Send message"}
              btnCss={
                "bg-[#EF7D00] py-[13.5px] rounded-[12px] text-white hover:border hover:bg-white hover:text-[#EF7D00] duration-200 ease-in "
              }
            />
          </div>

          <div className="absolute right-0">
            <WorldMap />
          </div>
        </div>
      </div>
    </div>
  );
};
