import { NavLink } from "react-router";
import { RiMenu3Fill, RiCloseFill } from "react-icons/ri";
import { useState } from "react";

const positions = {
  TOP: "top-0 w-full",
  RIGHT: "flex-col h-full right-0 ",
  BOTTOM: "bottom-0 w-full",
  LEFT: "flex-col h-full left-0 ",
};

function Navbar({ links, position, hamburguer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav
        className={`bg-zinc-950 sticky z-30 justify-around text-white  p-4 font-semibold gap-3 flex ${positions[position]}`}
      >
        {hamburguer ? (
          <div className="w-full relative">
            <div className="w-full flex justify-between relative">
              {links.visible.map((visible, idx) => (
                <NavLink to={visible.to} key={idx}>
                  {visible.content}
                </NavLink>
              ))}
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                <RiMenu3Fill size={20} /> 
              </button>
            </div>
          </div>
        ) : (
          links.map((link, idx) => (
            <NavLink
              key={idx}
              className={({ isActive }) =>
                isActive ? "text-white" : "text-zinc-300"
              }
              to={link.to}
            >
              <span className="flex justify-center flex-col items-center">
                {link.icon}
                {link.label}
              </span>
            </NavLink>
          ))
        )}
      </nav>
      {hamburguer &&
        // createPortal(
          <aside className={`fixed right-0 font-semibold z-40 flex flex-col p-5 gap-2 top-0 w-screen h-screen bg-zinc-950 text-zinc-200 ${isOpen ? "translate-x-0 opacity-100" : "opacity-0 translate-x-full"} ease-in duration-300`}>
            <div className="flex justify-end">
              <button type="button" className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <RiCloseFill size={20} />
              </button>
            </div>
            <div className="flex flex-col pl-5 gap-10 justify-center h-full">
              {links.hidden.map((hidden, idx) => (
                hidden.separator 
                ? hidden.separator 
                : <NavLink key={idx} to={hidden.to} className="hover:scale-102">
                  {hidden.icon}
                  {hidden.label}
                </NavLink>
              ))}
            </div>
          </aside>
          // document.body,
        }
    </>
  );
}

export default Navbar;
