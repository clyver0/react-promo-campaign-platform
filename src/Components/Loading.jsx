export const Loading = ({className, classNameIcon}) => {
  return (
    <div className={` loading  ${className}`}>
      <p className={`loading-icon ${classNameIcon} `}></p>
    </div>
  );
};
