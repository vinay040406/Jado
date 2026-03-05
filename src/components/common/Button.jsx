import React from "react";

const Button = ({ text, btnCss }) => {
  return <button className={`${btnCss}`}>{text}</button>;
};

export default Button;
