import React, { useEffect, useState } from "react";
import Button from "./Button";

const Form = ({
  title,
  fields = [],
  buttonText,
  btnCss,
  formCss,
  titleCss,
  inputCss,
  textareaCss,
  parentCss,
}) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
    company: "",
  });
  const [error, setError] = useState(false);
  const [sweetAlert, setSweetAlert] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.username === "" ||
      formData.email === "" ||
      formData.message === ""
    ) {
      setError(true);
      return;
    } else {
      setFormData({
        username: "",
        email: "",
        message: "",
        company: "",
      });

      setError(false);

      const sweetAlertTimeout = setTimeout(() => {
        setSweetAlert(true);
      }, 1000);

      setTimeout(() => {
        setSweetAlert(false);
        clearTimeout(sweetAlertTimeout);
      }, 4000);
    }
  };

  return (
    <div className={`p-2 bg-[#f3e7d3] rounded-2xl z-10 ${parentCss}`}>
      <form
        onSubmit={handleSubmit}
        className={`${formCss} p-4 flex flex-col gap-4 bg-white rounded-2xl`}
      >
        {title && <span className={`${titleCss}`}>{title}</span>}

        {fields.map((field, index) => (
          <div key={index} className="flex flex-col gap-1">
            <label>{field.label}</label>

            {field.type === "textarea" ? (
              <textarea
                className={`${textareaCss} resize-none`}
                placeholder={field.placeholder}
                name={field.name}
                value={formData[field.name]}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [e.target.name]: e.target.value,
                  }))
                }
              />
            ) : (
              <input
                className={`${inputCss}`}
                type={field.type}
                placeholder={field.placeholder}
                name={field.name}
                value={formData[field.name]}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    [e.target.name]: e.target.value,
                  }))
                }
              />
            )}
            {error && formData[field.name] === "" && (
              <p className="text-base text-red-500">{field.name} is required</p>
            )}
          </div>
        ))}

        <Button type="submit" text={buttonText} btnCss={btnCss} />
      </form>

      {sweetAlert && (
        <h2 className="text-[48px] fixed top-0 left-0 z-101 text-white bg-[#EF7D00] font-semibold h-screen w-screen flex justify-center items-center">
          Message Sent Successfully
        </h2>
      )}
    </div>
  );
};

export default Form;
