function Input({
    label,
    type = "text",
    name,
    placeholder,
    value,
    onChange,
    required = false,
    className = "",
  }) {
    return (
      <div className="mb-4">
        
        {/* Label */}
        {label && (
          <label className="block mb-1 font-medium text-gray-700">
            {label}
          </label>
        )}
  
        {/* Input */}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`w-full border border-gray-300 p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        />
      </div>
    );
  }
  
  export default Input;