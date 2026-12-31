JavaScript
const Button = ({ text, className = "" }) => {
  return (
    <button
      className={`px-5 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${className}`}
    >
      {text}
    </button>
  )
}

export default Button