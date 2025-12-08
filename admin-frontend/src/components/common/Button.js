const Button = ({ children, onClick, type = "button", className = "" }) => {
  return (
    <button
      type={type}
      className={`admin-btn ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
