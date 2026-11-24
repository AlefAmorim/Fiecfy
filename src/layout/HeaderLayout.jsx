import { NavLink } from "react-router";
import Header from "../components/Header";
import Logo from "../components/Logo";
import { FiSearch } from "react-icons/fi";
import { GoHome, GoHomeFill } from "react-icons/go";
import { IoFileTrayFull, IoFileTrayOutline } from "react-icons/io5";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import ProfileArea from "../components/ProfileArea";

function HeaderLayout({
    linksNavBar,
    linksLg,
    notWidthLg
}) {
    const { user } = useContext(UserContext);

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
    return (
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
            <div className="h-full">
                {
                    user 
                    ?
                    <ProfileArea />
                    : ( <Navbar
                            links={notWidthLg ? linksNavBar : linksLg}
                            hamburguer={notWidthLg}
                            position="TOP"
                        /> )
                }
            </div>
        </Header>
    )
}

export default HeaderLayout;