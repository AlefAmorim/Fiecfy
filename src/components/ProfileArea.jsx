import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import { upload } from "../services/apiUsers";
import { notify } from "../utils/alert";

function ProfileArea() {
    const { user, setUser } = useContext(UserContext);
    const handleChangePic = async (e) => {
        e.preventDefault();
        try {
            const form = new FormData();
            form.append("profile_pic", e.target.files);
            console.log(file)
            console.log(e.target.files[0])
            console.log(form)
            const response = await upload(form);
            console.log(response);
            setUser({...user, pic_url: response.path});
            notify("success", response.message);
        } catch (error) {
            notify("error", "Falha");
        }
    }

    return (
        <div className="h-full rounded-full w-40 bg-gray-300/20 hover:bg-gray-100/30 flex md:justify-between p-2">
            <div className="h-full items-center hidden md:flex">
                <h2>{user.name}</h2>
            </div>
            <div className="h-full ">
                <input type="file" accept=".png;.jpg;.webp;.jpeg" onInput={handleChangePic}/>
                <img className="h-full rounded-full" src={user.pic_url} alt="Profile picture" />
            </div>
        </div>
    )
}

export default ProfileArea;