import Button from "./Button";

const Heading = ({
  title,
  heading,
  desc,
  buttonCss,
  buttonText,
  parentCss,
  titleCss,
  headingCss,
  titleSibling,
  descCss,
}) => {
  return (
    <div className={`flex flex-col justify-between ${parentCss}`}>
      <div className={` ${titleCss} flex text-[#EF7D00] items-center`}>
        <span className="mr-1.25">{titleSibling}</span>
        <span className={` text-base font-semibold  text-[#EF7D00]`}>
          {title}
        </span>
      </div>
      <h1 className={`${headingCss}`}>{heading}</h1>
      <p className={`${descCss}`}>{desc}</p>
      <Button text={buttonText} btnCss={buttonCss} />
    </div>
  );
};

export default Heading;
