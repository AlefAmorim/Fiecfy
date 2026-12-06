import { NavLink } from "react-router";
import Button from "./Button";
import { TfiWorld } from "react-icons/tfi";

function Footer({ items, className = ""}) {
  return (
    <footer className={`w-full h-full p-3 flex flex-col gap-10 ${className}`}>
      <hr className="text-zinc-500 h-px" />

      <section>
        <section className="flex flex-col lg:flex-row lg:justify-around gap-10">
          {items.map((item, itIdx) => (
            <div key={itIdx+1}>
              <span className="text-zinc-200 font-semibold ">{item.title}</span>
              <ul
                className={`flex ${item.direction || "flex-col"} gap-2 text-zinc-400`}
                key={itIdx}
              >
                {item.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <NavLink
                      className="hover:text-zinc-100 hover:underline"
                      to={link.to}
                      target={link.target_blank && "_blank"}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </section>
      {/* <span className="w-full h-0.5 bg-zinc-400/20"/> */}
      <hr className="text-zinc-500 h-px" />
      <section>
        <section>
          <Button
            type="button"
            label="English"
            className="font-semibold text-zinc-100 p-1 pl-3 pr-3 border border-zinc-100 rounded-full flex gap-2 items-center hover:border-2"
            icon={<TfiWorld size={14} />}
          />
        </section>
      </section>
    </footer>
  );
}

export default Footer;
