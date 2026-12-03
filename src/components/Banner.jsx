import Button from "./Button";

const defaultStyles = {
  1:``,
  2:`h-full bg-linear-to-r w-full from-pink-500 to-cyan-400 animate-slideUp`
}


function Banner({children, bannerStyle = 1, className, clickHandler}) {
  return (
    <div className={`${defaultStyles[bannerStyle] || ""} ${className}`} onClick={clickHandler}>
      {children}
    </div>
  )
}

export default Banner;