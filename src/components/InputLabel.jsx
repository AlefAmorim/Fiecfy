import { useState } from "react";
import { VscEye, VscEyeClosed  } from "react-icons/vsc";

const defaultClassName = `w-full flex items-center h-[50px] rounded-md border-zinc-700 flex placeholder:text-gray placeholder:text-semibold`;
const focusDefaultClassName = `has-focus:shadow-md `;

function InputLabel({
  label,
  name, 
  id,
  value,
  icon,
  required,
  className = defaultClassName,
  labelStyle = "",
  focusClassName = focusDefaultClassName,
  type = "test",
  placeholder,
  changeHandler,
  inputHandler,
  error
}) {
  const [showPass, setShowPass] = useState(false);
  
  return (
    <div className="w-full flex flex-col gap-3">
      <label htmlFor={id} className={labelStyle}>
        { label }
        {
          required && (
            <span className="pl-1 text-red-500">
              *
            </span>
          )
        }
      </label>
      <div className={`${defaultClassName} ${className} ${focusClassName} ${error ?"err":""}`}>
        <div className=" bg-red flex items-center">
          {icon}
        </div>
        <input className="w-full h-full outline-0 p-2" required={required} type={showPass ? "text" : type} value={value} onChange={changeHandler} onInput={inputHandler} name={name} id={id} placeholder={placeholder} />
        {
          type === "password" && (
            <button type="button" className="h-10 w-10 cursor-pointer p-2 rounded-full hover:bg-zinc-400/10" onClick={() => setShowPass(!showPass)}>
              {showPass ? <VscEyeClosed size={20}/> : <VscEye size={20}/>}
            </button>
          )
        }
      </div>
      {
        error && (
          <div className="text-red-500 text-xs">
            <span>{error}</span>
          </div>
        )
      }
    </div>
  )
}

export default InputLabel;