import Card from "../components/Card";
import Header from "../components/Header";
import InputLabel from "../components/InputLabel";
import { FiSearch } from "react-icons/fi";
import { useEffect, useState } from "react";
import { listGenres } from "../services/apiGenres";
import getImageUrl from "../utils/getImgUrl";
import SkeletonGenreCard from "../components/Skeletons/SkeletonGenre";
import { listPublicPlaylists } from "../services/apiPlaylists";
import { listArtists } from "../services/apiArtists";
import ContainerScroll from "../components/ContainerScroll";
import { useSearchTerm } from "../hooks/useSearchTerm";
import { listSongs } from "../services/apiSongs";
import { notify } from "../utils/alert";
import SkeletonArtist from "../components/Skeletons/SkeletonArtist";
import SkeletonMusic from "../components/Skeletons/SkeletonMusic";
import { useCardClick } from "../hooks/useCardClick";
import BannerPlaylist from "../components/Banners/BannerPlaylist";

function Search() {
   const { term, searchHandler } = useSearchTerm(true);
   const [genres, setGenres] = useState([]);
   const [playlists, setPlaylists] = useState([]);
   const [artists, setArtists] = useState([]);
   const [songs, setSongs] = useState([]);
   const [loading, setLoading] = useState(true);
   const { cardClickFn, closeBanner, playlist, showBanner } = useCardClick();

   const fetchGenres = async () => {
      let genresData = await listGenres();
      if (!Array.isArray(genresData)) return [];
      [genresData] = genresData;
      return genresData;
   };

   useEffect(() => {
      const fetchResults = async () => {
         if (!term) return;
         //  setLoading(true);
         const responsePlaylists = await listPublicPlaylists(term);
         const responseArtists = await listArtists(term);
         const responseSongs = await listSongs(term);
         const error =
            responsePlaylists.error ||
            responseArtists.error ||
            responseSongs.error;
         if (error) {
            notify("error", error);
         }

         setPlaylists(responsePlaylists[0] || []);
         setArtists(responseArtists[0] || []);
         setSongs(responseSongs[0] || []);
         setLoading(false);
      };
      fetchResults();
   }, [term]);

   useEffect(() => {
      const setDatas = async () => {
         const data = await fetchGenres();
         setGenres(data);
         setLoading(false);
      };
      setDatas();
   }, []);

   return (
      <section className="w-full z-1 overflow-y-scroll bg-linear-to-t p-4 from-primary from-70% to-[#242424] bg-local lg:rounded-md flex flex-col gap-3">
         <Header className="bg-transparent! flex flex-col w-full">
            <h2 className="w-full text-3xl font-bold text-zinc-100">Search</h2>
            <InputLabel
               className="bg-zinc-100 w-full! text-zinc-950 p-2 md:hidden animate-fadeIn"
               placeholder="What do you want to listen to?"
               icon={<FiSearch size={25} />}
               changeHandler={searchHandler}
            />
         </Header>
         {term && (
            <section>
               <section>
                  <h3 className="w-full text-2xl font-bold text-zinc-100">
                     Songs
                  </h3>
                  <ContainerScroll hasScrollButtons={true}>
                     {loading ? (
                        <SkeletonMusic />
                     ) : songs.length ? (
                        songs.map((song) => (
                           <Card
                              title={song.title}
                              img={getImageUrl(song.cover_image)}
                              alt={`Image song ${song.title}`}
                              key={song.id}
                           />
                        ))
                     ) : (
                        <p className="text-xl font-semibold text-center text-zinc-400">
                           No songs found.
                        </p>
                     )}
                  </ContainerScroll>
               </section>
               <section>
                  <h3 className="w-full text-2xl font-bold text-zinc-100">
                     Playlists
                  </h3>
                  <ContainerScroll hasScrollButtons={true}>
                     {loading ? (
                        <SkeletonMusic />
                     ) : playlists.length ? (
                        playlists.map((playlist) => (
                           <Card
                              title={playlist.name}
                              img={getImageUrl(playlist.picture_url)}
                              alt={`Image playlist ${playlist.name}`}
                              key={playlist.id}
                              onBtnClick={() => cardClickFn(playlist)}
                           />
                        ))
                     ) : (
                        <p className="text-xl font-semibold text-center text-zinc-400">
                           No playlists found.
                        </p>
                     )}
                  </ContainerScroll>
               </section>
               <section>
                  <h3 className="w-full text-2xl font-bold text-zinc-100">
                     Artists
                  </h3>
                  <ContainerScroll hasScrollButtons={true}>
                     {loading ? (
                        <SkeletonArtist />
                     ) : artists.length ? (
                        artists.map((artist) => (
                           <Card
                              title={artist.name}
                              classImg="rounded-full!"
                              img={getImageUrl(artist.profile_pic_url)}
                              alt={`Image artist ${artist.name}`}
                              key={artist.id}
                           />
                        ))
                     ) : (
                        <p className="text-xl font-semibold text-center text-zinc-400">
                           No artists found.
                        </p>
                     )}
                  </ContainerScroll>
               </section>
            </section>
         )}

         <section className="w-full grid  grid-cols-[repeat(2,1fr)]   gap-5 justify-center">
            {loading ? (
               <SkeletonGenreCard />
            ) : (
               genres.map((genre) => (
                  <Card
                     key={genre.id}
                     img={getImageUrl(genre.cover_image)}
                     title={genre.name}
                     styleObj={{ backgroundColor: genre.hex_cover_bg }}
                     className={`${genre.hex_cover_bg ? "" : "bg-green-600!"} w-full! relative! rounded-lg! overflow-hidden cursor-pointer transition-colors`}
                     classImg=" w-40 h-40 rotate-45 relative  self-end translate-y-[30%] translate-x-[30%]"
                     classTitle="self-start absolute text-2xl! font-bold justify-self-start"
                  />
               ))
            )}
         </section>
         <BannerPlaylist closeBanner={closeBanner} playlist={playlist} showBanner={showBanner} />
      </section>
   );
}

export default Search;
