import { PiPlayFill } from "react-icons/pi";
import Button from "./Button";

const cards = {
  default: `flex-none w-40 p-2 hover:bg-zinc-600/30! font-medium text-zinc-100 rounded-sm`,
  playlist: `flex gap-3  p-2 h-full items-center bg-zinc-500  font-semibold text-zinc-100 rounded-sm hover:scale-102`
};

function Card({ children, title, img, alt, cardStyle = "default", classImg, className, classTitle, styleObj, onCardClick, onBtnClick, titleClick}) {
  return cardStyle === "default" ? (
    <div className={`${cards.default} ${className} group/card`} style={styleObj} onClick={onCardClick}>
      {children || (
        <div className={`flex flex-col w-full h-full relative`}>
          <img className={`rounded-sm ${classImg}` } src={img} alt={alt} />
          <h3 className={`text-balance ${classTitle} ${titleClick && "cursor-pointer hover:underline"}`} onClick={titleClick}>{title}</h3>
          {
            onBtnClick && (
              <Button className="absolute right-1 top-[45%] bg-green-500 w-12! h-12! shadow-[0_0_6px_#242424] hover:shadow-[0_0_2px_#242424]  scale-0 group-hover/card:scale-100 transition-transform rounded-full text-zinc-950" icon={<PiPlayFill size={20}/>} clickHandler={onBtnClick} id="btn-play-card" title="play playlist" type="button"/>
            )
          }
        </div>
      )}
    </div>
  ) : (
    <div className={`${cards.playlist} ${className}`} style={styleObj} onClick={onCardClick}>
      <img className={`rounded-md w-20 ${classImg}`} src={img} alt={alt} />
      <h3 className={`text-balance ${classTitle} ${titleClick && "cursor-pointer hover:underline"}`} onClick={titleClick}>{title}</h3>
    </div>
  );
}

export default Card;
