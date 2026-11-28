import { useEffect } from "react";
import Skeleton from "react-loading-skeleton";

const cards = {
  default: `flex-none w-40 p-2 hover:bg-zinc-600/30! font-medium text-zinc-100 rounded-sm`,
  playlist: `flex gap-3  h-full items-center bg-zinc-500  font-semibold text-zinc-100 rounded-sm hover:scale-102`
};

function Card({ children, title, img, alt, cardStyle = "default", classImg, className, classTitle, styleObj}) {
  return cardStyle === "default" ? (
    <div className={`${cards.default} ${className}`} style={styleObj}>
      {children || (
        <div className={`flex flex-col w-full h-full relative`}>
          <img className={`rounded-sm ${classImg}` } src={img} alt={alt} />
          <h3 className={`text-balance ${classTitle}`}>{title}</h3>
        </div>
      )}
    </div>
  ) : (
    <div className={`${cards.playlist} ${className}`} style={styleObj}>
      <img className={`rounded-md w-20 ${classImg}`} src={img} alt={alt} />
      <h3 className={`text-balance ${classTitle}`}>{title}</h3>
    </div>
  );
}

export default Card;
