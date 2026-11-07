const defaultClass = `w-[120px] p-2 rounded-full  flex justify-center items-center align-center cursor-pointer font-semibold hover:scale-102 transition-colors `;

function Button({
  id,
  name,
  className = defaultClass,
  label,
  type = "submit",
  title,
  value = 0,
  icon,
  clickHandler
}){
  return (
    <button id={id} name={name}  type={type} value={value} title={title} onClick={clickHandler} className={`${defaultClass} ${className}`}>
      { icon }
      { label }
    </button>
  )
}

export default Button;