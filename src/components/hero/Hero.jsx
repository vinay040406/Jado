import Navbar from "../common/Navbar";
import Heading from "../common/Heading";
import Icons from "../common/Icons";
import Form from "../common/Form";

const Hero = () => {
  return (
    <div className="flex flex-col xl:h-202.5">
      <Navbar />

      <div className="w-full m-auto  mt-45 bg-[linear-gradient(to_right,#FEFEFE00,#FEFEFE00),url('/assets/images/webp/HeroBgImage.webp')] bg-cover bg-center ">
        <div className="flex max-w-360 w-full mx-auto justify-center 2xl:px-0 xl:px-15 lg:px-10 px-4 items-center relative ">
          <div className="flex lg:flex-row flex-col lg:gap-0 md:gap-30 gap-15 justify-between items-center lg:items-start lg:text-left text-center lg:mb-42 mb-30 lg:h-113 max-w-285 w-full ">
            <div className="max-w-120.25">
              <Heading
                parentCss={
                  "lg:h-93 lg:items-start items-center gap-4 justify-start"
                }
                title={"Professional Translation Services"}
                titleCss={
                  "bg-[#EF7D0014] w-fit py-2 px-4 rounded-[100px] lg:mb-0 mb-5 text-[var(--text-sm)] font-[var(--weight-medium)]"
                }
                heading={"Breaking Language Barriers Across the Whole World"}
                headingCss={"text-[64px] font-[var(--weight-normal)]"}
                desc={
                  "Breaking language barriers with precision, expertise, and cutting-edge technology. We deliver accurate translations across 100+ languages, tailored to your industry needs."
                }
                descCss={"text-[#4C4C4C] font-[var(--weight-normal)]"}
                buttonText={"Get Started Free"}
                buttonCss={
                  "w-fit mt-8 px-5 py-[13.5px] rounded-[12px] bg-black text-white duration-300 ease hover:text-black hover:bg-transparent hover:border text-[var(--text-md)] font-[var(--weight-medium)]"
                }
                titleSibling={<Icons icon="professional" />}
              />
            </div>
            <Form
              parentCss={"max-w-105 w-full"}
              formCss={"w-full"}
              title={"Let’s talk! 👋"}
              titleCss={" font-semibold"}
              inputCss={
                "px-4 py-3 rounded-[12px] bg-[#f9f9f9] outline-[#ef7d00] text-[var(--text-md)] font-[var(--weight-normal)]"
              }
              textareaCss={
                "h-[131px] outline-[#ef7d00] text-[var(--text-md)] font-[var(--weight-normal)]"
              }
              fields={[
                { type: "text", placeholder: "Your Name", name: "name" },
                { type: "email", placeholder: "Your Email", name: "email" },
                {
                  type: "textarea",
                  placeholder: "I’m looking for...",
                  name: "message",
                },
              ]}
              buttonText={"Send message"}
              btnCss={
                "bg-[#EF7D00] py-[13.5px] rounded-[12px] text-white hover:border hover:bg-white hover:text-[#EF7D00] duration-200 ease-in text-[var(--text-md)] font-[var(--weight-medium)]"
              }
            />
            <div className="absolute right-0 -top-20">
              <Icons icon="worldMap" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
