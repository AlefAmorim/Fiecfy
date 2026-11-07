import { createPortal } from "react-dom"


function Overlay({children}) {
  return (
    createPortal(
      <div className="w-full h-screen absolute z-50 top-0 bg-zinc-950/50">
        {children}
      </div>,
      document.body
    )
  )
}

export default Overlay;