import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { BiSolidStar } from "react-icons/bi";
import { useState } from "react";

export const ProductsLi = ({
  spanA,
  spanB,
  spanC,
  spanD,
  className = "",
  spanClassName = "",
  spanClassNameA = "",
  spanClassNameB = "",
  spanClassNameC = "",
}) => {
  return (
    <li className={` products-li ${className} ${spanD ? 'font-title text-sec-300' : ''}`}>
      {spanA && (
        <span
          className={` products-li-span  flex products-li-span-a ${spanClassName} ${spanClassNameA}`}
        >
          {spanA}
        </span>
      )}
      {spanB && (
        <span
          className={`products-li-span  products-li-span-b ${spanClassName} ${spanClassNameB}`}
        >
          {spanB}
        </span>
      )}
      {spanC && (
        <span
          className={`products-li-span products-li-span-c ${spanClassName} ${spanClassNameC}`}
        >
          {spanC}
        </span>
      )}
    </li>
  );
};
