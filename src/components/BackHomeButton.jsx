import { useNavigate } from "react-router";
import { IoArrowBack } from "react-icons/io5";
import Button from "./Button";

function BackHomeButton({ className = "" }) {
  const navigate = useNavigate();

  return (
    <Button
      type="button"
      id="back-home"
      name="back-home"
      title="Back to home"
      label="Home"
      icon={<IoArrowBack size={20} />}
      clickHandler={() => navigate("/")}
      className={`absolute top-4 left-4 md:left-1/4 w-max! gap-2 px-4 text-zinc-300 hover:text-white hover:bg-zinc-300/20 ${className}`}
    />
  );
}

export default BackHomeButton;
