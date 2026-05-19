function Button({ label, variant = "primary", onClick, className = "" }) {

    const baseStyle = "px-5 py-3 rounded font-sans cursor-pointer font-semibold transition-all duration-200";
  
    const variants = {
      primary: "text-white bg-[#02042a] border border-[#2b84ea] hover:text-[#0b72e7]",
      secondary: "bg-[#2b84ea] text-white hover:bg-[#0b72e7]",
      danger: "bg-red-500 text-white hover:bg-red-600",
      success: "bg-green-500 text-white hover:bg-green-600",
    };
  
    return (
      <button
        onClick={onClick}
        className={`${baseStyle} ${variants[variant]} ${className}`}
      >
        {label}
      </button>
    );
  }
  
  export default Button;