import Heading from "../common/Heading";
import Icons from "../common/Icons";

const Subject = () => {
  return (
    <div
      id="subjectareas"
      className="mx-auto w-full bg-[#1D1F26] flex flex-col items-center gap-10 2xl:px-0 xl:px-15 lg:px-10 px-4"
    >
      <Heading
        parentCss={
          "max-w-[721px] lg:mt-25 mt-15 gap-4 items-center text-center"
        }
        titleSibling={<Icons icon="dot" />}
        title={"Subject Areas"}
        heading={"Industry Expertise That Sets Us Apart"}
        headingCss={"text-[48px] font-[var(--weight-normal)] text-white"}
        desc={
          "Our translators are specialists in their fields, ensuring terminological accuracy and industry-appropriate language for every project."
        }
        descCss={" font-[var(--weight-normal)] text-[#CCCCCC]"}
      />

      <div className="flex flex-wrap justify-center gap-6 max-w-218 w-full text-center mb-30">
        {SubjectData.map((item, index) => (
          <div
            className="bg-[#26282F] border border-[#FEFEFE14] hover:border-transparent duration-200 ease-in rounded-3xl h-40.5 w-50 text-white flex flex-col gap-4 justify-center items-center"
            key={index}
          >
            {item.svg}

            <span className="px-9 text-[var(--text-xl)] font-[var(--weight-medium)]">
              {item.title}
            </span>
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
    svg: <Icons icon="transport" />,
  },
  {
    title: "Renewable Energy",
    svg: <Icons icon="energy" />,
  },
  {
    title: "Tourism & Travel",
    svg: <Icons icon="tourism" />,
  },
  {
    title: "Health & Medicine",
    svg: <Icons icon="health" />,
  },
  {
    title: "Food & Enjoyment",
    svg: <Icons icon="food" />,
  },
  {
    title: "Technology",
    svg: <Icons icon="technology" />,
  },
  {
    title: "Marketing & Advertising",
    svg: <Icons icon="marketing" />,
  },
  {
    title: "Education",
    svg: <Icons icon="education" />,
  },
];
