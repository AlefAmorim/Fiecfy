import { useNavigate } from "react-router";
import Button from "../components/Button";
import InputLabel from "../components/InputLabel";
import Logo from "../components/Logo";
import { useEffect, useState } from "react";
import { MdCheck } from "react-icons/md";
import { verifyPassword } from "../utils/verifypassword";
import { register } from "../services/apiAuth";
import { notify } from "../utils/alert";
import BackHomeButton from "../components/BackHomeButton";

const passConditions = [
  "1 letter upper and lower case",
  "1 number and a special character (example: #@!?&*)",
  "Mínimum 8 characteres",
];

function SingUp() {
  const navigate = useNavigate();
  const [conditionsPass, setConditionPass] = useState({
    0: false,
    1: false,
    2: false,
  });
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const singUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDisabled(true);
    try {
      const response = await register(form);
      notify("success", "Cadastro efetuado com sucesso!");
      navigate("/Login");
    } catch (error) {
      notify("error", error.message);
    } finally {
      setLoading(false);
      setDisabled(false);
    }
  };

  
  useEffect(()=> {
    const validar = () => {
      const invalidos = Object.keys(form).filter((key) => !form[key].trim());
      const dontPass = Object.keys(conditionsPass).filter((key) => !conditionsPass[key]);
      if (invalidos.length || dontPass.length) setDisabled(true);
      else setDisabled(false);
    };
    validar();
  }, [form]);

  const verify = (e) => {
    const { value } = e.target;
    const verifiedConditions = verifyPassword(value, conditionsPass);
    setConditionPass({ ...verifiedConditions });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <section className="min-h-screen bg-[#242424] flex flex-col items-center gap-5 justify-center p-5">
      <BackHomeButton />
      <div className="flex justify-center flex-col items-center gap-3">
        <Logo withName={false} />
        <h1 className="text-white text-center font-extrabold text-4xl">
          Sign up to start listening
        </h1>
      </div>
      <div>
        <form method="post" onSubmit={singUp} className="flex flex-col gap-5">
          <InputLabel
            label="Nome"
            id="name"
            required={true}
            name="name"
            labelStyle="text-white font-bold"
            className="text-white border-2 border-white! rounded-sm!"
            placeholder="You user name"
            changeHandler={handleChange}
          />

          <InputLabel
            label="Email"
            id="email"
            name="email"
            required={true}
            labelStyle="text-white font-bold"
            className="text-white border-2 border-white! rounded-sm!"
            placeholder="youremail@example.com"
            changeHandler={handleChange}
          />

          <div className="flex flex-col gap-2">
            <InputLabel
              label="Password"
              id="password"
              name="password"
              required={true}
              labelStyle="text-white font-bold"
              className="text-white border-2 border-white! rounded-sm!"
              placeholder="********"
              inputHandler={verify}
              changeHandler={handleChange}
              type="password"
            />
            <div className="m-2 flex flex-col gap-2 text-sm text-white">
              <span className="font-bold">
                Your password must contain at least
              </span>
              {passConditions.map((condition, idx) => (
                <div className="flex gap-2 font-medium text-xs">
                  {
                    <span
                      className={`w-5 h-5 flex justify-center items-center rounded-full transition-colors ${conditionsPass[idx] ? "bg-green-500 text-zinc-950" : "border border-zinc-400"}`}
                    >
                      <MdCheck
                        size={15}
                        className={`transition-transform ${conditionsPass[idx] ? "scale-100" : "scale-0"}`}
                      />
                    </span>
                  }
                  {condition}
                </div>
              ))}
            </div>
          </div>

          <Button
            disabled={disabled}
            loading={loading}
            id="signup"
            name="signup"
            title="Signup"
            label="Sign Up"
            className="w-full bg-green-400 p-3 font-bold!"
          />
        </form>
      </div>
      <div className="text-center text-zinc-400 font-semibold flex flex-col gap-2">
        <p> Already have an account?</p>
        <button
          type="button"
          onClick={() => navigate("/Login")}
          to="SingUp"
          className="p-3 hover:bg-zinc-300/20 rounded-full text-white font-semibold hover:font-bold hover:scale-105 transition-all cursor-pointer"
        >
          Log in
        </button>
      </div>
    </section>
  );
}

export default SingUp;
