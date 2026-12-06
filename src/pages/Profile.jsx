import { useContext, useEffect, useState } from "react";
import UserContext from "../contexts/UserContext";
import getFileUrl from "../utils/getFileUrl";
import { SiGooglephotos } from "react-icons/si";
import Button from "../components/Button";
import { IoLogOutOutline, IoSaveOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";
import CheckboxCircle from "../components/CheckboxCircle";
import InputLabel from "../components/InputLabel";
import { updateUser, upload } from "../services/apiUsers";
import { notify } from "../utils/alert";
import { logout } from "../services/apiAuth";
import { useNavigate, useOutletContext } from "react-router";
import { UseEffectsContext } from "../contexts/EffectsContext";

const filed_edit = [
  {
    label: "Name",
    placeholder: "Your Name",
    field: "name",
    type: "text",
  },
  {
    label: "Email",
    placeholder: "example@domain.com",
    field: "email",
    type: "email",
  },
  {
    label: "Password",
    placeholder: "*******",
    field: "password",
    type: "password",
  },
  {
    label: "Confirm Password",
    placeholder: "Confirm Password",
    field: "confirmPassword",
    type: "password",
  },
];

const toggleCheckedStyle = `
has-checked:after:hidden
has-checked:bg-green-500
has-checked:border-green-500
has-checked:text-zinc-900
`;

const defaultData = {
  name: "",
  password: "",
  confirmPassword: "",
  email: "",
};

function Profile() {
  const { user, setUser } = useContext(UserContext);
  const { effectsEnabled, setEffectsEnabled } = UseEffectsContext();
  const { notWidthLg } = useOutletContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(defaultData);
  const [errors, setErrors] = useState(defaultData);
  // const [effectsEnabled, setEffectsEnabled] = useState(localStorage.getItem("effectsEnabled"));

  useEffect(() => {
    const setUserData = () => {
      setFormData({ ...formData, name: user?.name, email: user?.email });
    };
    setUserData();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrors({ ...errors, [name]: "" });
    setFormData({ ...formData, [name]: value });
  };

  const changePhoto = async (e) => {
    const formData = new FormData();
    formData.append("profile_pic", e.target.files[0]);
    const response = await upload(formData);
    if(response.message) notify("success", response.message);
    if(response.path) setUser({...user, pic_url: response.path});
  }

  const validateFields = () => {
    const fields = Object.keys(formData);
    const filledFields = fields.filter((field) => formData[field].trim());
    if (!filledFields.length) {
      fields.forEach((field) =>
        setErrors({ [field]: "Fill the filed(s) to make changes." }),
      );
      return false;
    }

    const confirmPass =
      formData.password.trim() && formData.confirmPassword.trim();
    if (!confirmPass) {
      setErrors({
        ...errors,
        password: "Inform the password.",
        confirmPassword: "Confirm the password.",
      });
      return false;
    }

    const match = formData.password === formData.confirmPassword;
    // console.log(formData);
    if (!match) {
      setErrors({
        ...errors,
        password: "The passwords don't match!",
        confirmPassword: "The passwords don't match!",
      });
      return false;
    }
    return true;
  };

  const handleEffectCheck = (e) => {
    const { checked } = e.target;
    localStorage.setItem("effectsEnabled", checked);
    setEffectsEnabled(checked);
  }

  const submitHandler = async (e) => {
    e.preventDefault();
    const valid = validateFields();
    if (!valid) {
      return setLoading(false);
    }
    setLoading(true);
    const response = await updateUser(formData);
    if (response.message) notify("success", response.message);
    setErrors(defaultData);
    setLoading(false);
  };

  const onLogout = () => {
    logout();
    setUser(null);
    return navigate("/");
  }

  return (
    <section className="h-full w-full default-round-lg bg-gradient-black overflow-y-auto p-4">
      <section className="w-full p-3 flex flex-col gap-3 justify-center text-center">
        <div className="w-full flex justify-center">
          <div className="w-max h-max relative flex justify-center overflow-hidden group cursor-pointer">
            <img
              src={getFileUrl(user.pic_url || "")}
              className="w-50 h-50 rounded-full"
              alt="Picture Profile"
            />
            <div className="group-hover:scale-100 lg:opacity-100 opacity-0 lg:scale-0 absolute transition-transform top-0  text-zinc-900/80 w-50 h-full flex justify-center items-center rounded-full bg-zinc-900/60">
              <input
                type="file"
                className="text-transparent w-full h-full absolute cursor-pointer rounded-full"
                onChange={changePhoto}
              />
              <SiGooglephotos size={50} className="pointer-events-none" />
            </div>
          </div>
        </div>
        <h2 className="text-white font-semibold text-5xl">{user.name}</h2>
        <div className="text-center flex flex-col justify-center">
          <p className="flex flex-col font-semibold text-zinc-500">
            <span className="font-bold text-xl text-green-600">
              {user.quantity_playlists}
            </span>
            Playlists
          </p>
        </div>
        <div className="flex flex-wrap gap-4 items-center justify-center">
          <Button
            icon={<IoLogOutOutline size={20} />}
            label="Logout"
            clickHandler={onLogout}
            title="Logout"
            id="logout"
            name="logout"
            className="text-zinc-300 gap-3 border-zinc-300 border-2 self-center"
          />
          <CheckboxCircle
            id="feature"
            name="feature"
            title="Enable effects"
            label="Enable effects"
            labelStyle="text-zinc-300 font-semibold cursor-pointer"
            className="border-zinc-300 text-zinc-300"
            checkedClassName={toggleCheckedStyle}
            inputClassname="absolute"
            checked={effectsEnabled}
            checkHandler={handleEffectCheck}
            icon={
              effectsEnabled && (
                <FaCheck size={12} className="pointer-events-none" />
              )
            }
          />
        </div>
      </section>
      <section className="p-3 text-zinc-100">
        <form onSubmit={submitHandler} className="grid md:grid-cols-2 gap-3">
          {filed_edit.map((field) => (
            <InputLabel
              id={field.field}
              name={field.field}
              className="border-zinc-400! has-focus:border-zinc-100! transition-colors border-2"
              type={field.type}
              changeHandler={handleChange}
              placeholder={field.placeholder}
              value={formData[field.field] || ""}
              label={field.label}
              error={errors[field.field]}
            />
          ))}
          <Button
            id="save"
            icon={<IoSaveOutline size={20} />}
            label="Save changes"
            title="Save Changes"
            className="group/save w-max gap-3 border-2 border-zinc-200 text-zinc-200 hover:bg-zinc-200 hover:text-primary transition-colors"
            disabled={loading}
            loading={loading}
          />
        </form>
      </section>
    </section>
  );
}

export default Profile;