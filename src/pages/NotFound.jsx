import { useNavigate } from "react-router";
import { IoArrowBack } from "react-icons/io5";
import { MdHome } from "react-icons/md";
import Button from "../components/Button";

function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="animate-fadeIn default-round-lg bg-gradient-black bg-local w-full min-w-0 h-full overflow-y-auto overflow-x-hidden p-6 flex flex-col items-center justify-center gap-5 text-center">
      <span className="text-8xl sm:text-9xl font-extrabold text-green-500 leading-none">
        404
      </span>
      <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
        Page not found
      </h2>
      <p className="max-w-md text-zinc-400">
        We couldn't find{" "}
        this page
        . The page may have been moved or it doesn't exist.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          type="button"
          id="not-found-home"
          title="Back to home"
          label="Back to home"
          icon={<MdHome size={20} />}
          clickHandler={() => navigate("/")}
          className="w-max! gap-2 px-6 bg-zinc-100 text-zinc-900 hover:bg-zinc-300"
        />
        <Button
          type="button"
          id="not-found-back"
          title="Go back"
          label="Go back"
          icon={<IoArrowBack size={20} />}
          clickHandler={() => navigate(-1)}
          className="w-max! gap-2 px-6 border-2 border-zinc-400 text-zinc-300 hover:bg-zinc-400/10"
        />
      </div>
    </section>
  );
}

export default NotFound;
