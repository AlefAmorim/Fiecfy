
const FIXED_POS = {
  TOP: "top-0 w-full",
  BOTTOM: "bottom-0 w-full"
};

function Header({
  children,
  fixed = false,
  fixed_pos = "TOP",
  className = ""
}){
  return (
    <header className={`w-full bg-zinc-950 z-30 flex justify-between items-center text-white  p-2 font-semibold gap-3  ${fixed ? `sticky ${FIXED_POS[fixed_pos]}` : ""} ${className}` }>
      {children}
    </header>
  )
}


export default Header;
