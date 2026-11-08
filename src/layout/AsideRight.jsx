import { useNavigate } from "react-router";
import Button from "../components/Button";
import { LuPanelRightClose } from "react-icons/lu";
import { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import Aside from "../components/Aside";

const painelHiddenBtnStyle = `
w-full h-full flex items-center p-2 justify-center text-zinc-400 group-hover:text-zinc-300 cursor-pointer
`

const defaultBtnStyle = `
absolute -translate-x-full group-hover:translate-0 transition-transform top-2 left-2 w-max! text-zinc-500 hover:scale-100! hover:text-zinc-400 h-max!
after:h-full after:bg-zinc-950/80 after:w-20 after:flex
`

function AsideRight() {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  return (
    // <Aside className={`lg:animate-slideLeft justify-center relative p-3 ${hidden?"w-[5%]! hover:w-[6%]!":"w-[30%]!"}`}>
    <Aside className={`lg:animate-slideLeft justify-center relative p-3 w-full`/*${hidden?"w-[30%]! ":"w-full!"}`*/}>
      <Button
        className={hidden?painelHiddenBtnStyle:defaultBtnStyle}
        icon={hidden ? <IoIosArrowBack size={30} /> : <LuPanelRightClose size={20} />}
        title="Hidden player view"
        clickHandler={()=> setHidden(!hidden)}
      />
      {!hidden && (
        <div className="flex flex-col gap-3 text-center items-center justify-center">
          <h2 className="animate-slideLeft  font-bold text-2xl ">Find something to play</h2>
          <Button
            clickHandler={() => navigate("/Search")}
            label="Search"
            title="search to listen"
            className="animate-slideLeft delay-75 font-bold! bg-green-500 text-zinc-900"
          />
        </div>
      )}
    </Aside>
  );
}

export default AsideRight;
