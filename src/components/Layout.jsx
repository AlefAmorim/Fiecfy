import { Navigate, NavLink, Outlet, useNavigate, useSearchParams } from "react-router";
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
import Button from "./Button";
import Overlay from "./Overlay";
import Banner from "./Banner";
import AsideLeft from "../layout/AsideLeft";
import AsideRight from "../layout/AsideRight";

const links = [
  { to: "/", label: "Home", icon: <MdHome size={20} /> },
  { to: "/Search", label: "Search", icon: <LuSearch size={20} /> },
  { to: "/Library", label: "Your Library", icon: <LuLibrary size={20} /> },
  { to: "/Premium", label: "Premium", icon: <FaSpotify size={20} /> },
];

const linksNavBar = [
  { to: "/Login", label: "Log in" },
  { to: "/SingUp", label: "Sing up" },
  { separator: <span key="separator" className="w-5 h-2 hover:bg-zinc-400 bg-white" /> },
  { to: "/Premium", label: "Premium" },
  { to: "/Download", label: "Download" },
  { to: "/Privacy", label: "Privacy" },
  { to: "/Terms", label: "Terms" },
];

const linksLg = [
  { to: "/Premium", label: "Premium" },
  { to: "/Support", label: "Support" },
  { to: "/Download", label: "Download" },
  { separator: <hr key="separator" className="w-px h-10 hover:bg-zinc-400 bg-white" /> },
  { to: "/SingUp", label: "Sing up" },
  {
    to: "/Login",
    label: "Log in",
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
  const [searchParams, setSearchParams] = useSearchParams();
  const [windowWidth, setWindowWidth] = useState(0);
  const [notWidthLg, setNotWidthLg] = useState(false);
  const navigate = useNavigate();

  const verificarBreak = (width) => {
    const isBreak = Object.keys(breaks).some((key) => width >= breaks[key]);

    return isBreak;
  };

  const fetchTerm = async (term, media) => {
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${term.replace(" ", "+")}&media=${media}`);
      const responseJSON = await response.json();
      if(!response.ok) throw Error(responseJSON);
      return responseJSON;
    } catch (error) {
      console.error(error);
    }
  }

  const changeHandler = (e) => {
    navigate("/Search")
    const { value } = e.target;
    setTimeout(async () => {
      setSearchParams({ term: value });
      // const musics = await fetchTerm(value, "music");
      // const podcasts = await fetchTerm(value, "podcast");
      // console.log(`Musics: ${musics}`)
      // console.log(`Podcasts: ${podcasts}`)
    }, 800);

    
  }

  
  useEffect(() => {
    const verificarLg = () => {
      setNotWidthLg(windowWidth < breaks.lg);
      // if (windowWidth < breaks.lg) setNotWidthLg(true);
      // else setNotWidthLg(false);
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
    <div className="bg-zinc-950 grid grid-rows-[10%_80%_10%] grid-cols-[100%] justify-between w-screen h-dvh max-h-dvh">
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
                name="term"
                className="p-2 text-sm h-full "
                placeholder="What do you want to play?"
                id="term"
                onChange={changeHandler}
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
      <main className="bg-zinc-950 lg:p-1 w-full flex gap-2 lg:grid lg:grid-cols-[20%_minmax(60%,1fr)_auto] lg:transition-[grid-template-columns]">
        <AsideLeft />
        {/* <section className=" overflow-y-auto"> */}
        <Outlet /> {/* Renderiza a página da rota  */}
        {/* </section> */}
        <AsideRight />
      </main>
      {
        notWidthLg ?
        <Navbar
          links={links}
          className="w-[90dvw]! justify-center m-auto rounded-full bottom-2! gap-5! animate-slideUp"
          position="BOTTOM"
        />
        : (
          
          <div className="m-1">
            <Banner bannerStyle="2" clickHandle={() => console.log("Ok")} className="rounded-md p-2 pl-3 pr-4 flex gap-2 justify-between items-center text-white">
              <div>
                <h3 className="font-semibold">Preview Fiecfy</h3>
                <p className="text-sm">Sing up to get unlimited songs and podcasts with occasional ads. No credit card needed.</p>
              </div>  
              <Button clickHandler={()=> navigate("/SingUp")} className="w-100 h-10 hover:scale-103 flex p-3 items-center font-bold bg-zinc-100 hover:bg-zinc-200 text-sm  text-zinc-800" label="Sign up free"/>
            </Banner>
          </div>
        )
      }
      {/* <Navbar links={links} className="w-full! justify-around" position="BOTTOM" /> */}
    </div>
  );
}

export default Layout;
