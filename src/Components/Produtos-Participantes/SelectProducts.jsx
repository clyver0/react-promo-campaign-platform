import { useState } from "react";
import { validate } from "../../functions/form/validation";

export const SelectProducts = ({
  name,
  value = "",
  disabled = false,
  onChange = () => {},
  options = [],
  optionDefault = "",
}) => {
  return (
    <div className={`product-filter-select-div`}>
      <select
        className={` product-filter-select `}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        <option value="" className="">
          {optionDefault}
        </option>
        {options.map((option, key) => (
          <option key={key} value={option.value}>
            {option.text}
          </option>
        ))}
      </select>
    </div>
  );
};
