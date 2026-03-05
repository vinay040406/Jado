import React from "react";
import Heading from "./common/Heading";
import { Dot } from "./common/Icons";
import Form from "./common/Form";

const Contact = () => {
  return (
    <div
      id="contact"
      className=" bg-[linear-gradient(to_right,#FEFEFE00,#FEFEFE00),url('/Images/HeroBgImage.webp')] bg-cover bg-center mx-auto  max-w-360 w-full py-30  2xl:px-0 xl:px-15 lg:px-10 px-5 "
    >
      <div className="max-w-285 w-full mx-auto flex lg:flex-row flex-col lg:justify-between items-center lg:items-start gap-10 lg:gap-0  ">
        <div className="max-w-106.5 w-full  flex flex-col gap-10">
          <Heading
            heading={"Let's Start Your Translation Project"}
            headingCss={"text-[48px] font-normal "}
            parentCss={
              "gap-4 lg:text-left text-center lg:items-start items-center"
            }
            desc={
              "Get a free quote within hours. Tell us about your project and our team will get back to you with a tailored solution."
            }
            descCss={"text-[#4C4C4C]"}
            title={"Contact Us"}
            titleSibling={<Dot />}
          />
          <span className="border opacity-15 border-[#1D1F26]"></span>
          <div className="flex flex-col gap-3 lg:items-start items-center">
            <span className="text-base font-normal text-[#4C4C4C] leading-[150%]">
              Email
            </span>
            <span className="text-[24px] font-semibold leading-[150%]">
              info@jado.com
            </span>
            <span className="text-base font-normal text-[#4C4C4C] leading-[150%]">
              Phone
            </span>
            <span className="text-[24px] font-semibold leading-[150%]">
              +1 (555) 123-4567
            </span>
          </div>
        </div>
        <Form
          parentCss={"max-w-[484px] w-full"}
          formCss={"gap-4 w-full"}
          inputCss={"px-4 py-3 bg-[#F9F9F9] rounded-[12px] outline-[#ef7d00] "}
          textareaCss={"h-[144px] outline-[#ef7d00]"}
          buttonText={"Submit"}
          btnCss={
            "bg-[#EF7D00] py-3 text-white rounded-[12px]  hover:border hover:bg-white hover:text-[#EF7D00] duration-200 ease-in "
          }
          fields={[
            {
              label: "Full Name",
              type: "text",
              placeholder: "John Doe",
              name: "username",
            },
            {
              label: "Email Address",
              type: "text",
              placeholder: "john123@gamil.com",
              name: "email",
            },
            {
              label: "Company",
              type: "text",
              placeholder: "John Technologies Limited",
              name: "company",
            },
            {
              label: "Message",
              type: "textarea",
              placeholder:
                "We want to get our server reports translated from...",
              name: "message",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Contact;
