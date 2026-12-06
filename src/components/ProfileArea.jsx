import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import getImageUrl from "../utils/getImgUrl";
import { useNavigate } from "react-router";

function ProfileArea() {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  return (
    <div className="w-14 h-14 relative flex p-1 cursor-pointer" onClick={()=> navigate("/Profile")}>
      <img
        className="border-3 border-zinc-300/20  hover:bg-gray-100/30 w-full h-full rounded-full"
        src={getImageUrl(user.pic_url || "")}
        alt="Profile picture"
      />
    </div>
  );
}

export default ProfileArea;
