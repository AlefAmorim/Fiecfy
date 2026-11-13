import { useEffect, useRef, useState } from "react";
import { TiChevronLeft, TiChevronRight } from "react-icons/ti";
const classBtnsScroll = `w-10 h-10 rounded-xl bg-zinc-600 flex justify-center items-center shadow-xs shadow-zinc-950/20 relative opacity-0 scale-0 group-hover:scale-100 group-hover:opacity-75 transition-all pointer-events-auto cursor-pointer  text-zinc-200 disabled:cursor-not-allowed disabled:scale-0 disabled:text-[#242424]`;

function ContainerScroll({ children, hasScrollButtons = false }) {
  const containerRef = useRef(null); // Essa variável conterá uma referência ao elemento HTML com o scroll
  const [maxScroll, setMaxScroll] = useState(0);
  const [maxWidth, setMaxWidth] = useState(0);
  const [disabledScroll, setDisabledScroll] = useState({
    left: false,
    right: false,
  });

  const definirMaxScroll = () => {
      const { current } = containerRef;
      const { width } = current.getBoundingClientRect();
      const { length } = current.children;
      const max = current.scrollWidth - width;
      const maxScrollValue = max / length; // Divide o comprimento do container pela quantidade de elementos
      setMaxWidth(max);
      setMaxScroll(maxScrollValue);
    }

  

  useEffect(() => {
    // const definirMaxScroll = () => {
    //   const { current } = containerRef;
    //   const { width } = current.getBoundingClientRect();
    //   const { length } = current.children;
    //   const max = current.scrollWidth - width;
    //   const maxScrollValue = max / length; // Divide o comprimento do container pela quantidade de elementos
    //   setMaxWidth(max);
    //   setMaxScroll(maxScrollValue);
    // };
    window.addEventListener("resize", () => {
     definirMaxScroll();
    })
    definirMaxScroll();
  }, []);

  const scroll = (e) => {
    const { current } = containerRef;
    const { id } = e.target;
    const pos =
      id === "left"
        ? current.scrollLeft - maxScroll
        : current.scrollLeft + maxScroll;
    current.scrollTo({
      left: pos + 100,
      behavior:"smooth"
    });
    if (id === "left" && pos <= 0) {
      return setDisabledScroll({ ...disabledScroll, left: true });
    } else if (id === "right" && pos >= maxWidth) {
      return setDisabledScroll({ ...disabledScroll, right: true });
    } else {
      return setDisabledScroll({ left:false, right: false });

    }
  };
  return (
    <div className="relative h-full max-w-dvw flex flex-col group gap-3">
      {/* Container com os botões de scroll */}
      {hasScrollButtons && (
        <div className="absolute z-50 h-full   w-full flex items-center justify-between pointer-events-none p-2 group">
          <button
            type="button"
            className={`${classBtnsScroll}`}
            id="left"
            onClick={scroll}
            disabled={disabledScroll.left}
          >
            <TiChevronLeft size={20} className="pointer-events-none" />
          </button>
          <button
            type="button"
            className={`${classBtnsScroll}`}
            disabled={disabledScroll.right}
            id="right"
            onClick={scroll}
          >
            <TiChevronRight size={20} className="pointer-events-none" />
          </button>
        </div>
      )}
      {/* Content */}
      <div
        className="h-full scrollbar-none overflow-x-scroll flex p-3"
        ref={containerRef}
      >
        {children}
      </div>
    </div>
  );
}

export default ContainerScroll;
