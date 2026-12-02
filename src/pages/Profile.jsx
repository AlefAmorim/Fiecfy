import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import getImageUrl from "../utils/getImgUrl";
import { SiGooglephotos } from "react-icons/si";

function Profile(){
    const { user } = useContext(UserContext);
    return (
        <section className="h-full w-full default-round-lg bg-gradient-black">
            <section className="w-full p-3 flex gap-3">
                <div className="w-max h-max relative overflow-hidden group cursor-pointer">
                    <img src={getImageUrl(user.pic_url)} className="w-50 rounded-full" alt="Picture Profile" />
                    <div className="group-hover:scale-100 scale-0 absolute transition-transform top-0  text-zinc-900/80 w-full h-full flex justify-center items-center rounded-full bg-zinc-900/60">
                        <input type="file" className="text-transparent w-full h-full absolute cursor-pointer rounded-full"/>
                        <SiGooglephotos size={50} className="pointer-events-none"/>
                    </div>
                </div>
                <h2 className="text-white font-semibold text-2xl self-end">{user.name}</h2>

            </section>

        </section>
    );
}

export default Profile;