import { createPortal } from "react-dom";
import Banner from "../Banner";
import Button from "../Button";
import getImageUrl from "../../utils/getImgUrl";
import { NavLink } from "react-router";

function BannerPlaylist({showBanner, closeBanner, playlist}) {
   return (
      showBanner && 
        createPortal(
          <Banner
            className="animate-fadeIn absolute top-0 bg-zinc-900/50 w-dvw h-dvh z-50 flex justify-center items-center flex-col"
            clickHandler={closeBanner}
          >
            <div className="w-max">
              <Button
                clickHandler={closeBanner}
                label="Close"
                className="underline text-zinc-400"
              />
              <div
                className="w-150 h-max p-3 flex gap-3 items-center rounded-md bg-gradient-black"
                /*bg-linear-to-t from-green-600 to-green-800"*/ onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <img
                  src={getImageUrl(playlist?.picture_url || "")}
                  alt={`Image playlist ${playlist?.name || ""}`}
                  className="rounded-sm"
                />
                <div className="text-center">
                  <h3 className="font-bold text-xl text-zinc-100">
                    Do do you wan't to hear the {playlist?.name} playlist?
                  </h3>
                  <p className="font-medium mt-5 text-sm text-zinc-300 ">
                    Do the{" "}
                    {
                      <NavLink
                        to="/Login"
                        className="font-semibold underline hover:text-zinc-100"
                      >
                        Login
                      </NavLink>
                    }{" "}
                    or{" "}
                    {
                      <NavLink
                        to="/SingUp"
                        className="font-semibold underline hover:text-zinc-100"
                      >
                        SingUp
                      </NavLink>
                    }{" "}
                    to enjoy this and much more...
                  </p>
                </div>
              </div>
            </div>
          </Banner>,
          document.body,
        )
   )
}

export default BannerPlaylist;