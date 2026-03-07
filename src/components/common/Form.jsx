import { useState, useRef } from "react";
import Button from "./Button";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";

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
    name: "",
    email: "",
    message: "",
    company: "",
  });

  const form = useRef();

  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.name === "" ||
      formData.email === "" ||
      formData.message === ""
    ) {
      setError(true);
      return;
    } else {
      setFormData({
        name: "",
        email: "",
        message: "",
        company: "",
      });

      setError(false);
      setTimeout(() => {
        Swal.fire({
          icon: "success",
          title: "success",
          text: "Message Sent Successfully",
          timer: 2000,
        });
      }, 200);

      emailjs.sendForm("service_ytj9b5v", "template_pb3vw91", form.current, {
        publicKey: "lj1COJ7x38fGs-1wp",
      });
    }
  };

  return (
    <div
      className={`p-2 z-40 bg-white/30 backdrop:blur(10px) shadow-[10px_10px_20px_0px_#00000033)] rounded-2xl  ${parentCss}`}
    >
      <form
        ref={form}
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
            {error && formData[field.name].includes(Number) && (
              <p className="text-base text-red-500">
                {field.name} must be in alphabets
              </p>
            )}
          </div>
        ))}

        <Button type="submit" text={buttonText} btnCss={btnCss} />
      </form>
    </div>
  );
};

export default Form;
