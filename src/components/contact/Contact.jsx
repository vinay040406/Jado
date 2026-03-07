import Heading from "../common/Heading";
import Form from "../common/Form";
import Icons from "../common/Icons";

const Contact = () => {
  return (
    <div
      id="contactus"
      className="bg-[linear-gradient(to_right,#FEFEFE00,#FEFEFE00),url('/assets/images/webp/HeroBgImage.webp')] scale-y-[-1] bg-cover bg-center mx-auto w-full lg:py-30 py-15 2xl:px-0 xl:px-15 lg:px-10 px-4"
    >
      <div className="max-w-285 w-full mx-auto flex lg:flex-row flex-col lg:justify-between items-center scale-y-[-1] lg:items-start gap-10 lg:gap-0">
        <div className="max-w-106.5 w-full flex flex-col gap-10">
          <Heading
            heading={"Let's Start Your Translation Project"}
            headingCss={"text-[48px] font-normal"}
            parentCss={
              "gap-4 lg:text-left text-center lg:items-start items-center"
            }
            desc={
              "Get a free quote within hours. Tell us about your project and our team will get back to you with a tailored solution."
            }
            descCss={"text-[#4C4C4C] font-normal"}
            title={"Contact Us"}
            titleSibling={<Icons icpon="dot" />}
          />

          <span className="border opacity-15 border-[#1D1F26]"></span>

          <div className="flex flex-col gap-3 lg:items-start items-center">
            <span className="font-normal text-[#4C4C4C] leading-[150%]">
              Email
            </span>

            <a
              href="mailto:info@jado.com"
              className="text-[24px] font-semibold leading-[150%]"
            >
              info@jado.com
            </a>

            <span className="font-normal text-[#4C4C4C] leading-[150%]">
              Phone
            </span>

            <a
              href="tel:+15551234567"
              className=" text-[24px] font-semibold leading-[150%]"
            >
              +1 (555) 123-4567
            </a>
          </div>
        </div>

        <Form
          parentCss={"max-w-[484px] w-full"}
          formCss={"gap-4 w-full"}
          inputCss={
            "px-4 py-3 bg-[#F9F9F9] rounded-[12px] outline-[#ef7d00] text-[var(--text-md)] font-[var(--weight-normal)]"
          }
          textareaCss={
            "h-[144px] outline-[#ef7d00] text-base font-[var(--weight-normal)]"
          }
          buttonText={"Submit"}
          btnCss={
            "bg-[#EF7D00] py-3 text-white rounded-[12px] hover:border hover:bg-white hover:text-[#EF7D00] duration-200 ease-in text-[var(--text-md)] font-[var(--weight-medium)]"
          }
          fields={[
            {
              label: "Full Name",
              type: "text",
              placeholder: "John Doe",
              name: "name",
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
