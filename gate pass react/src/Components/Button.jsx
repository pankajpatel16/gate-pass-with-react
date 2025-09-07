const Button = ({prop, icon:Icon , className = ""}) => {
  return (
    <button
      className={`"w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50" ${className}`}
      type="submit"
    >
      {prop}
      {Icon && <Icon className="w-5 h-5 animate-spin-slow" /> }
    </button>
  );
};

export default Button;
