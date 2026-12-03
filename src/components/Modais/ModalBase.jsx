import { createPortal } from "react-dom";

function ModalBase({children, className, bgOverlay, closeHandler, open}) {
  return (
    open &&
    createPortal(
      <div className={`absolute top-0 animate-fadeIn z-50 w-full h-full flex justify-center items-center ${bgOverlay && "bg-zinc-950/60"} ${className}`} onClick={(e) => {
        e.stopPropagation();
        closeHandler()
      }}>
        {children}
      </div>,
      document.body
    )
  )
}

export default ModalBase;