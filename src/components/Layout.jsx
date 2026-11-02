import { NavLink, Outlet } from "react-router";
import { MdHome } from "react-icons/md";
import { LuSearch, LuLibrary } from "react-icons/lu";
import { FaSpotify } from "react-icons/fa";
import Navbar from "./Navbar";
import Header from "./Header";
import Logo from "./Logo";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { GoHome, GoHomeFill } from "react-icons/go";
import { IoFileTrayOutline, IoFileTrayFull } from "react-icons/io5";

const links = [
  { to: "/", label: "Home", icon: <MdHome size={20} /> },
  { to: "/Search", label: "Search", icon: <LuSearch size={20} /> },
  { to: "/Library", label: "Your Library", icon: <LuLibrary size={20} /> },
  { to: "/Premium", label: "Premium", icon: <FaSpotify size={20} /> },
];

const linksNavBar = [
  { to: "/Login", label: "Log in" },
  { to: "/SingUp", label: "Sing up" },
  { separator: <span className="w-5 h-2 hover:bg-zinc-400 bg-white" /> },
  { to: "/Premium", label: "Premium" },
  { to: "/Download", label: "Download" },
  { to: "/Privacy", label: "Privacy" },
  { to: "/Terms", label: "Terms" },
];

const linksLg = [
  { to: "/Premium", label: "Premium" },
  { to: "/Support", label: "Support" },
  { to: "/Download", label: "Download" },
  { separator: <hr className="w-px h-10 hover:bg-zinc-400 bg-white" /> },
  { to: "/Login", label: "Log in" },
  {
    to: "/SingUp",
    label: "Sing up",
    class:
      "rounded-full bg-zinc-100 text-zinc-800 h-10 p-6 hover:scale-104 hover:text-zinc-800! hover:bg-zinc-300",
  },
];

const breaks = {
  sm: 0,
  md: 0,
  lg: 900,
};

function Layout() {
  const [windowWidth, setWindowWidth] = useState(0);
  const [notWidthLg, setNotWidthLg] = useState(false);

  const verificarBreak = (width) => {
    const isBreak = Object.keys(breaks).some((key) => width >= breaks[key]);

    return isBreak;
  };

  useEffect(() => {
    const verificarLg = () => {
      if (windowWidth < breaks.lg) setNotWidthLg(true);
      else setNotWidthLg(false);
    };

    window.addEventListener("resize", () => {
      const currWidth = window.innerWidth;
      if (verificarBreak(currWidth)) setWindowWidth(currWidth);
      else if (windowWidth >= breaks.lg) setWindowWidth(0);
    });

    window.addEventListener("load", () => {
      const currWidth = window.innerWidth;
      if (verificarBreak(currWidth)) setWindowWidth(currWidth);
    });

    verificarLg();
  }, [windowWidth]);

  return (
    <div className="bg-zinc-950">
      <Header fixed={true} fixed_pos="TOP">
        <div className="flex  gap-3">
          <Logo withName={notWidthLg} />
          <button className="p-3 bg-[#242424] scale-0 md:scale-100 md:animate-fadeIn trasnition-all  rounded-full ">
            <NavLink
              to="/"
              className="flex justify-center items-center hover:scale-102 h-full w-full text-white bg-red"
            >
              {({ isActive }) =>
                isActive ? <GoHomeFill size={25} /> : <GoHome size={25} />
              }
            </NavLink>
          </button>
          <div className="scale-0 md:animate-fadeIn md:scale-100 w-max flex bg-[#242424] h-max rounded-full has-focus:border-2 has-focus:border-white transition-all cursor-pointer font-semibold items-center md:p-3 lg:p-0 hover:bg-[#2c2c2c] hover:border hover:border-zinc-400 group">
            <div className=" lg:p-3 pr-0 text-zinc-400 group-hover:text-white">
              <FiSearch size={25} />
            </div>
            <div className="h-full items-center hidden lg:flex ">
              <input
                type="search"
                name=""
                className="p-2 text-sm h-full "
                placeholder="What do you want to play?"
                id=""
              />
              <span className="w-px bg-zinc-400 h-8" />
              <button className="hover:text-white p-3 cursor-pointer">
                <NavLink
                  to="/Search"
                  className="flex justify-center items-center hover:scale-102 h-full w-full text-white bg-red"
                >
                  {({ isActive }) =>
                    isActive ? (
                      <IoFileTrayFull size={25} />
                    ) : (
                      <IoFileTrayOutline size={25} />
                    )
                  }
                </NavLink>
              </button>
            </div>
          </div>
        </div>
        {/* <InputLabel icon={<FiSearch size={20}/>} placeholder="What do you want to play?" className="bg-zinc-600! font-medium rounded-full!"/> */}
        <div>
          <Navbar
            links={notWidthLg ? linksNavBar : linksLg}
            hamburguer={notWidthLg}
            position="TOP"
          />
        </div>
      </Header>
      <main className="bg-zinc-950 lg:p-4">
        {/* <section className=" overflow-y-auto"> */}
        <Outlet /> {/* Renderiza a página da rota  */}
        {/* </section> */}
      </main>
      <Navbar
        links={links}
        className="w-[90dvw]! justify-center m-auto rounded-full bottom-2! gap-5!"
        position="BOTTOM"
      />

      {/* <Navbar links={links} className="w-full! justify-around" position="BOTTOM" /> */}
    </div>
  );
}

export default Layout;
