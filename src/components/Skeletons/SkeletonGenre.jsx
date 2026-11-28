function SkeletonGenreCard({max = 6}) {
  return (
      Array.from({length: max}).map((_, idx) => (
        <div className={`flex-none  w-full! h-full relative! rounded-lg! overflow-hidden cursor-pointer transition-colors p-2 bg-zinc-600 font-medium text-zinc-100  m-3 animate-pulse`} key={idx}>
            <div className={`flex flex-col gap-3 w-full h-full relative`}>
              <div className={`w-40 h-40 rotate-45 relative  self-end translate-y-[30%] translate-x-[30%] rounded-sm bg-zinc-500` }></div>
              <div className={`text-balance rounded-sm bg-zinc-500 h-[20%]`}></div>
            </div>
        </div>
      ))
  )
}

export default SkeletonGenreCard;