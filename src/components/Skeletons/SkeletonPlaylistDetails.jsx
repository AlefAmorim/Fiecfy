function SkeletonPlaylistDetails({maxSongs = 3}){
  return (
    <section className="w-full  h-full bg-gradient-black default-round-lg p-4 overflow-y-auto animate-pulse">
        <section className="flex flex-col gap-10 ">
          <section className="flex gap-3 items-end">
            <div className="w-100 h-100 bg-zinc-600 rounded-md">
            </div>
            <section className="flex flex-col gap-3">
              <h2 className="w-100 h-20 bg-zinc-600">
              </h2>
              <p className="w-50 h-10 bg-zinc-600">
              </p>
            </section>
            <section className="">
              <span className="bg-zinc-600 w-20 ml-10  h-20 inline-block rounded-full">
              </span>
            </section>
          </section>
          <section className="w-full">
            <section className="w-full flex flex-col gap-3">
              {Array.from({length: maxSongs}).map((_, idx) => (
                <div
                  className="w-full grid items-center grid-cols-5 gap-4"
                  key={idx}
                >
                  <div className="w-20 h-20 bg-zinc-600 rounded-md">
                  </div>
                  <span className="inline w-30 h-10 bg-zinc-600" key={`track-${idx}`}></span>
                  <h4 className="w-30 h-10 bg-zinc-600"></h4>
                  <span
                    className="w-30 h-10 inline bg-zinc-600 "
                    key={`explicit-${idx}`}
                  >
                  </span>
                  <span className="w-30 h-10 bg-zinc-600 inline" key={`duration-${idx}`}></span>
                </div>
              ))}
            </section>
          </section>
        </section>
    </section>
  )
}

export default SkeletonPlaylistDetails;