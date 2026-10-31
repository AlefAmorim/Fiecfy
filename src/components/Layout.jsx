import { Outlet } from "react-router";
import { MdHome } from "react-icons/md";
import { LuLibraryBig, LuSearch } from "react-icons/lu";
import { FaSpotify } from "react-icons/fa";
import Navbar from "./Navbar";

const links = [
  { to: "/", label: "Home", icon: <MdHome size={20} /> },
  { to: "/Search", label: "Search", icon: <LuSearch size={20} /> },
  { to: "/Library", label: "Your Library", icon: <LuLibraryBig size={20} /> },
  { to: "/Premium", label: "Premium", icon: <FaSpotify size={20} /> },
];

const linksTop = {
  visible: [
    {
      to: "/",
      content: (
        <div className="flex items-center gap-2">
          <FaSpotify size={20} />
          Fiecfy
        </div>
      ),
    }
  ],
  hidden: [
    { to: "/Login", label: "Log in"},
    { to: "/SingUp", label: "Sing up"},
    { separator: <span className="w-5 h-2 hover:bg-zinc-400 bg-white"/>},
    { to: "/Premium", label: "Premium" },
    { to: "/Download", label: "Download"},
    { to: "/Privacy", label: "Privacy" },
    { to: "/Terms", label: "Terms"},
  ],
};

function Layout() {
  return (
    <main className=" bg-[#141414]">
      <Navbar links={linksTop} hamburguer={true}  position="TOP" />
      <section className=" overflow-y-auto">
        <Outlet /> {/* Renderiza a página da rota  */}
      </section>
      <Navbar links={links} position="BOTTOM" />
    </main>
  );
}

export default Layout;
