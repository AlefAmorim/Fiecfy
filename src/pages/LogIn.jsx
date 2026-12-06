import { useContext, useState } from "react";
import Logo from "../components/Logo";
import InputLabel from "../components/InputLabel";
import CheckboxCircle from "../components/CheckboxCircle";
import Button from "../components/Button";
import { NavLink, useNavigate } from "react-router";
import { login } from "../services/apiAuth";
import { notify } from "../utils/alert";
import { Toaster } from "sonner";
import UserContext from "../contexts/UserContext";
import BackHomeButton from "../components/BackHomeButton";

function LogIn() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  // const [errors, setErros] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [withPass, setWithPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const response = await login(form);
      setUser(response.data);
      localStorage.setItem("tkn", response.tkn);
      notify("success", "Login efetuado com sucesso!");
      navigate("/");
    } catch (error) {
      console.error(error);
      notify("error", "Falh ao realizar login");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // useEffect(()=>{
  //   console.log(form);
  // }, [form])

  const checkHandle = (e) => {
    const { checked } = e.target;
    setWithPass(checked);
  };

  return (
    <section className="min-h-screen bg-[#242424] flex flex-col items-center gap-5 justify-center p-5">
      <BackHomeButton />
      <div className="flex justify-center flex-col items-center gap-3">
        <Logo withName={false} />
        <h1 className="text-white text-center font-extrabold text-4xl">
          Welcome Back
        </h1>
      </div>
      <div>
        <form
          onSubmit={handleLogin}
          method="post"
          className="flex flex-col gap-5"
        >
          <InputLabel
            label="Email"
            id="email"
            required={true}
            name="email"
            labelStyle="text-white font-bold"
            className="text-white border-2 border-white! rounded-sm!"
            placeholder="youremail@example.com"
            changeHandler={handleChange}
          />
          {/* {
            withPass && (
              <div>
                <InputLabel label="Password" id="password" name="password" labelStyle="text-white font-bold" className="text-white border-2 border-white! rounded-sm!" placeholder="********" type="password" changeHandler={handleChange} />
                <NavLink to="/ForgotPass" className="text-green-600 hover:text-green-400 font-semibold text-xs hover:underline">
                  Forgot the password?
                </NavLink>
              </div>
            )
          } */}
          <div>
            <InputLabel
              label="Password"
              id="password"
              name="password"
              required={true}
              labelStyle="text-white font-bold"
              className="text-white border-2 border-white! rounded-sm!"
              placeholder="********"
              type="password"
              changeHandler={handleChange}
            />
            <NavLink
              to="/ForgotPass"
              className="text-green-600 hover:text-green-400 font-semibold text-xs hover:underline"
            >
              Forgot the password?
            </NavLink>
          </div>
          {/* <CheckboxCircle checkedClassName="border-white after:bg-white!" label="Log in with password" className="w-5! h-5! text-white border-white" labelStyle="text-white text-sm font-semibold" checkHandler={checkHandle} /> */}

          <Button
            id="login"
            name="login"
            title="Login"
            disabled={loading}
            loading={loading}
            label="Login"
            className="w-full bg-green-400 p-3 font-bold!"
          />
        </form>
      </div>
      <div className="text-center text-zinc-400 font-semibold flex flex-col gap-2">
        <p>Don't have an account?</p>
        <button
          type="button"
          onClick={() => navigate("/SingUp")}
          to="SingUp"
          className="p-3 hover:bg-zinc-300/20 rounded-full text-white font-semibold hover:font-bold hover:scale-105 transition-all cursor-pointer"
        >
          Sign up
        </button>
      </div>
    </section>
  );
}

export default LogIn;
