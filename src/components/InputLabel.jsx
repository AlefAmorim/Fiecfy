const defaultClassName = `w-full p-2 h-[50px] rounded-md border-zinc-700 flex placeholder:text-gray placeholder:text-semibold`;
const focusDefaultClassName = `has-focus:shadow-md `;

function InputLabel({
  label,
  name, 
  id,
  value,
  icon,
  className = defaultClassName,
  focusClassName = focusDefaultClassName,
  type,
  placeholder,
  changeHandler
}) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} >
        { label }
      </label>
      <div className={`${defaultClassName} ${className} ${focusClassName}`}>
        <div className=" bg-red flex items-center">
          {icon}
        </div>
        <input className="w-full outline-0 p-1" type={type} value={value} onChange={changeHandler} name={name} id={id} placeholder={placeholder} />
      </div>
    </div>
  )
}

export default InputLabel;