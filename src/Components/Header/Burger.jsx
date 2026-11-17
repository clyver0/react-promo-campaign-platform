import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { useContext } from "react";
import { AppContext } from "../../data/AppContext";

export const Burger = ({ isOpen, onClick, token }) => {
 const { bgPrimaryTop, setBgPrimaryTop } = useContext(AppContext);
  return (
  <button
    className={`burger-button ${bgPrimaryTop ? "burger-btn-pri" : "burger-btn-sec"}  `}
    onClick={onClick}
  >
    <IoMenu
      className={`burger-icon
      ${isOpen ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}
    />
    <IoClose
      className={`burger-icon
      ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
    />
  </button>
);}
