import { NavLink } from "react-router";
import { RiMenu3Fill, RiCloseFill } from "react-icons/ri";
import { useState } from "react";

const positions = {
  TOP: "top-0 w-full",
  RIGHT: "flex-col h-full right-0 ",
  BOTTOM: "bottom-0 w-full",
  LEFT: "flex-col h-full left-0 ",
};

function Navbar({ links, position, hamburguer, className }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav
        className={` bg-zinc-950 z-40 w-max text-white h-full p-2 font-semibold gap-3 flex items-center ${position ? ` sticky ${positions[position]}` : ""} ${className}`}
      >
        {hamburguer ? (
          <div className="w-full relative animate-fadeIn">
            <div className="w-full flex justify-between relative">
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
            link.separator 
            || 
            <NavLink
              key={idx}
              className={({ isActive }) =>
                isActive ? "text-white" : "text-zinc-400"
              }
              to={link.to}
            >
              {link.content || (
                <span className={`flex justify-center flex-col items-center hover:scale-102 transition-colors hover:text-zinc-300  rounded-2xl p-2 ${link.class} animate-fadeIn`}>
                  {link.icon}
                  {link.label}
                </span>
              )}
            </NavLink>
          ))
        )}
      </nav>
      {
        hamburguer && (
          // createPortal(
          <aside
            className={`fixed right-0 font-semibold z-1000 flex flex-col p-5 gap-2 top-0 w-screen h-screen bg-zinc-950 text-zinc-200 ${isOpen ? "translate-x-0 opacity-100" : "opacity-0 translate-x-full"} ease-in duration-300`}
          >
            <div className="flex justify-end">
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                <RiCloseFill size={20} />
              </button>
            </div>
            <div className="flex flex-col pl-5 gap-10 justify-center h-full">
              {links.map((link, idx) =>
                link.separator ? (
                  link.separator
                ) : (
                  <NavLink key={idx} to={link.to} className="hover:scale-102">
                    {link.icon}
                    {link.label}
                  </NavLink>
                ),
              )}
            </div>
          </aside>
        )
        // document.body,
      }
    </>
  );
}

export default Navbar;
