const defaultClassName = `w-[24px] h-[24px] border-2 rounded-full relative flex justify-center items-center transition-colors`;
const checkedStyle = `has-checked:after:scale-102 after:content-[''] after:rounded-full after:w-[12px] after:h-[12px] after:bg-zinc-700 after:scale-0 after:transition-transform after:absolute  after:rounded-full after:pointer-events-none`;

function CheckboxCircle({
  checked,
  id, 
  name, 
  label,
  title, 
  icon,
  className = defaultClassName,
  checkedClassName = "",
  inputClassname = "",
  labelStyle = "",
  checkHandler
}){
  return (
    <div className="flex gap-2">
      <div className={`${defaultClassName} ${checkedStyle} ${checkedClassName} ${className}`}>
        <input type="checkbox" className={`w-full h-full  border-none rounded-full z-10 cursor-pointer ${inputClassname}`} id={id} name={name} title={title} onChange={checkHandler} checked={checked}/>
        {icon}
      </div>
      <label className={labelStyle} htmlFor={id}>{label}</label>
    </div>
  )
}

export default CheckboxCircle;