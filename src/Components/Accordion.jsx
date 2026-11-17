import { m, LazyMotion, domAnimation } from 'framer-motion';
import { Search } from './Search';
import { BsArrowDown } from 'react-icons/bs';
import { IoIosArrowDown } from 'react-icons/io';
import { BiSolidDownArrow } from "react-icons/bi";
import { Animation } from '../data/Animation';
import { motion } from 'motion/react'

export const Accordion = ({
  titleButton = '',
  open = false,
  children,
  onClick,
  info = [],
  isVisible,
  onChange,
  word,
  headerClass = '',
  className = "bg-gray-500 text-white rounded-3xl border-white border-4 ",
}) => {
  const animate = {
    transition: { type: 'tween' },
    height: open ? 'auto' : 0,
    opacity: open ? 1 : 0.5,
  };

  return (
    <motion.div
      {...Animation()} className={` py-6 font-paragraph flex flex-col px-6 justify-between items-center   overflow-hidden max-w-none ${className}  `}>
      <button
        className={`text-2xl md:text-3xl w-full flex flex-row items-center cursor-pointer  font-title px-8 ${headerClass}`}
        type='button'
        onClick={onClick}
      >
        <p className={`   w-full leading-none  `}>{titleButton}</p>
        {
          <p
            className={` duration-300 ease-in-out  `}
            aria-label={open ? 'Fechar' : 'Abrir'}
          >
            {' '}
            <BiSolidDownArrow className={`transition-all w-6 h-auto  ${open ? 'rotate-180' : ''} `} />
            {/* <IoIosArrowDown className={`transition-all w-6 h-auto  ${open ? 'rotate-180' : ''} `} /> */}
          </p>
        }
      </button>
      <LazyMotion features={domAnimation} strict>
        <div className={`w-full ${open ? "" : "hidden"} `}>
          <m.div
            style={{ overflow: 'hidden' }}
            initial={{ height: 0, opacity: 1 }}
            animate={animate}
            exit={{ height: 0, opacity: 1 }}
          >
            {info.length ? (
              <Search className="mb-4" isVisible={isVisible} onChange={onChange} word={word} />
            ) : (
              ''
            )}
            {open && <div className='w-full text-sm md:text-base'>{children}</div>}
          </m.div>
        </div>
      </LazyMotion>
    </motion.div>
  );
};
