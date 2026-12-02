import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import { upload } from "../services/apiUsers";
import { notify } from "../utils/alert";
import InputLabel from "./InputLabel";
import { PiGooglePhotosLogo } from "react-icons/pi";
import getImageUrl from "../utils/getImgUrl";
import { useNavigate } from "react-router";

function ProfileArea() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);
  const handleChangePic = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
      form.append("profile_pic", e.target.files[0]);
      const response = await upload(form);
      setUser({
        ...user,
        pic_url: `${import.meta.env.VITE_BASE_URL_IMAGES}${response.path}`,
      });
      notify("success", response.message);
    } catch (error) {
      notify("error", "Falha");
    }
  };

  return (
    // <div className="h-full rounded-full w-40 bg-gray-300/20 hover:bg-gray-100/30 grid grid-cols-[70%_30%] p-2">
    //     <div className="w-full h-full items-center hidden md:flex">
    //         <h2>{user.name.split(" ")[0]}</h2>
    //     </div>
    //     <div className="w-full h-full rounded-full relative flex">
    //         {/* <input type="file" className="absolute w-full h-full rounded-full bg-red-500" accept="image/png, image/jpg, image/webp, image/jpeg" onInput={handleChangePic}/> */}
    //         <img className="w-full h-full rounded-full" src={user.pic_url} alt="Profile picture" />
    //     </div>
    // </div>
    <div className="w-14 h-14 relative flex p-1" onClick={()=> navigate("/Profile")}>
      {/* <InputLabel type="file" className="content-[''] text-trasnparent bg-transparent absolute w-full h-full rounded-full " accept="image/png, image/jpg, image/webp, image/jpeg" icon={<PiGooglePhotosLogo className="absolute"/>} inputHandler={handleChangePic}/> */}
      <img
        className="border-3 border-zinc-300/20  hover:bg-gray-100/30 w-full h-full rounded-full"
        src={getImageUrl(user.pic_url)}
        alt="Profile picture"
      />
    </div>
  );
}

export default ProfileArea;
