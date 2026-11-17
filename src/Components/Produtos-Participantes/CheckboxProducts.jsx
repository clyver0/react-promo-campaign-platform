export const CheckboxProducts = ({
  checked,
  onChange,
}) => {
  return (
    <label className="flex items-center gap-2  w-fit! ml-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        className="cursor-pointer w-4 h-4"
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
};