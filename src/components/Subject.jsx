import React from "react";
import Heading from "./common/Heading";
import {
  Dot,
  Education,
  Energy,
  Food,
  Health,
  Marketing,
  Technology,
  Tourism,
  Transport,
} from "./common/Icons";

const Subject = () => {
  return (
    <div
      id="subjectAreas"
      className="max-w-360 mx-auto w-full bg-[#1D1F26] flex flex-col items-center gap-15  2xl:px-0 xl:px-15 lg:px-10 px-5 "
    >
      <Heading
        parentCss={"max-w-[721px] mt-25 gap-4 items-center text-center"}
        titleSibling={<Dot />}
        title={"Subject Areas"}
        heading={"Industry Expertise That Sets Us Apart"}
        headingCss={"text-[48px] font-normal text-white"}
        desc={
          "Our translators are specialists in their fields, ensuring terminological accuracy and industry-appropriate language for every project."
        }
        descCss={"text-[#CCCCCC]"}
      />
      <div className="flex flex-wrap justify-center gap-6 max-w-218 w-full text-center mb-30">
        {SubjectData.map((item, index) => (
          <div
            className="bg-[#26282F] rounded-3xl h-40.5  w-50 text-white flex flex-col gap-4 justify-center items-center"
            key={index}
          >
            {item.svg}
            <span className="px-9 text-[24px]"> {item.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Subject;

export const SubjectData = [
  {
    title: "Transport & Logistics",
    svg: <Transport />,
  },
  {
    title: "Renewable Energy",
    svg: <Energy />,
  },
  {
    title: "Tourism & Travel",
    svg: <Tourism />,
  },
  {
    title: "Health & Medicine",
    svg: <Health />,
  },
  {
    title: "Food & Enjoyment",
    svg: <Food />,
  },
  {
    title: "Technology",
    svg: <Technology />,
  },
  {
    title: "Marketing & Advertising",
    svg: <Marketing />,
  },
  {
    title: "Education",
    svg: <Education />,
  },
];
