import Heading from "../common/Heading";
import Icons from "../common/Icons";
import TranslationCard from "./TranslationCard";

const Services = () => {
  return (
    <div
      id="services"
      className="max-w-285 w-full mx-auto lg:my-37.5 my-15 flex flex-col gap-15 lg:px-0 px-4 "
    >
      <div className="flex lg:justify-between lg:flex-row flex-col lg:items-start gap-10 lg:text-left text-center items-center">
        <div className="flex lg:flex-row flex-col items-center gap-4 justify-between w-full">
          <Heading
            heading={"Translation Solutions for Every Need"}
            headingCss={"text-4xl-custom max-w-100.5"}
          />
          <span className="font-semibold text-[#EF7D00] flex gap-[7.5px] items-center text-md]">
            <Icons icon="dot" />
            Our Services
          </span>
        </div>
      </div>
      <span className="w-full border border-[#1D1F26] opacity-10"></span>
      <div className="flex flex-wrap xl:flex-row xl:flex-nowrap gap-6 justify-center max-w-285 w-full">
        <TranslationCard />
      </div>
    </div>
  );
};

export default Services;
