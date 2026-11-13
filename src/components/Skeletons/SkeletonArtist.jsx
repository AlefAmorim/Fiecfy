function SkeletonArtist({ max = 10 }) {
  return Array.from({ length: max }).map((_, idx) => (
    <div
      className={`flex-none  w-40 p-3 font-medium text-zinc-100 rounded-sm h-50 m-3 animate-pulse`}
      key={idx}
    >
      <div className={`flex flex-col gap-3 w-full h-full relative`}>
        <div className={` bg-zinc-500 h-[80%] rounded-full`}></div>
        <div className={`text-balance rounded-sm bg-zinc-500 h-[10%]`}></div>
      </div>
    </div>
  ));
}

export default SkeletonArtist;
