
function ReusableDropdown({
  label,
  value,
  onChange,
  options,
  placeholder = "Select Option"
}) {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-lg px-3 py-2 w-full"
        required
      >
        <option value="">{placeholder}</option>

        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ReusableDropdown;
