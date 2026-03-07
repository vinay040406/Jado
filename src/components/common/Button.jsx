const Button = ({ text, btnCss }) => {
  return <button className={`${btnCss} duration-200 ease`}>{text}</button>;
};

export default Button;
