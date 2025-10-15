import React from "react";
import "./CustomButton.css";
import * as FaIcons from "react-icons/fa";

const CustomButton = ({
  type = "button",
  title,
  icon,
  variant = "default",
  disabled = false,
}) => {
  const Icon = FaIcons[icon];

  return (
    <button
      type={type}
      className={`custom-btn ${variant} ${disabled ? "loading" : ""}`}
      disabled={disabled}
    >
      {Icon && <Icon className={`icon ${disabled ? "spin" : ""}`} />}
      {title}
    </button>
  );
};

export default CustomButton;
