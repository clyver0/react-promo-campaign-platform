import { FaSearch } from "react-icons/fa";

export const Search = ({
  word = "",
  onChange,
  isVisible = true,
  placeholder,
  className,
}) => {
  return isVisible ? (
    <div className={`search-wrapper  ${className} `}>
      <FaSearch className="search-icon " />
      <input
        type="text"
        className="search-input "
        placeholder={placeholder}
        value={word}
        onChange={onChange}
      />
    </div>
  ) : null;
};
