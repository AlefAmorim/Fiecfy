import Footer from "../components/Footer";
import { IoLogoInstagram, IoLogoFacebook } from "react-icons/io5";
import { RiTwitterXLine } from "react-icons/ri";
import { artistas, trends } from "../mockData/playlists";
import Card from "../components/Card";
import ContainerScroll from "../components/ContainerScroll";

const itemsFooter = [
  {
    title: "Company",
    links: [
      { to: "/About", label: "About" },
      { to: "/Jobs", label: "Jobs" },
      { to: "/ForTheRecord", label: "For the Record" },
    ],
  },
  {
    title: "Communities",
    links: [
      { to: "/Artists", label: "For Artists" },
      { to: "/Creators", label: "For Creators" },
      { to: "/Authors", label: "For Authors" },
      { to: "/Developers", label: "Developers" },
      { to: "/Advertising", label: "Advertising" },
      { to: "/Investors", label: "Investors" },
      { to: "/Vendors", label: "Vendors" },
    ],
  },
  {
    title: "Communities",
    links: [
      { to: "/Artists", label: "For Artists" },
      { to: "/Creators", label: "For Creators" },
      { to: "/Authors", label: "For Authors" },
      { to: "/Developers", label: "Developers" },
      { to: "/Advertising", label: "Advertising" },
      { to: "/Investors", label: "Investors" },
      { to: "/Vendors", label: "Vendors" },
    ],
  },
  {
    title: "Useful links",
    links: [
      { to: "/Support", label: "Support" },
      { to: "/App", label: "Free Mobile App" },
      { to: "/PopularCountry", label: "Popular by country" },
      { to: "/TopSongLyrics", label: "Top Song Lyrics" },
      { to: "/Import", label: "Import your music" },
    ],
  },
  {
    title: "Spotify Plans",
    links: [
      { to: "/Individual", label: "Premium Individual" },
      { to: "/Duo", label: "Premium Duo" },
      { to: "/Family", label: "Premium Family" },
      { to: "/Student", label: "Premium Student" },
      { to: "/Free", label: "Spotify Free" },
    ],
  },
  {
    direction: "row",
    links: [
      {
        to: "/Individual",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <IoLogoInstagram />
          </span>
        ),
      },
      {
        to: "/Duo",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <RiTwitterXLine />
          </span>
        ),
      },
      {
        to: "/Family",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <IoLogoFacebook />
          </span>
        ),
      },
    ],
  },
];

function Home() {
  return (
    <section className="animate-fadeIn lg:rounded-md bg-[#141414] overflow-y-scroll max-h-[90dvh] lg:max-h-[70dvh]">
      <section className="pt-3">
        <h2 className=" w-full h-full pl-2 font-semibold text-zinc-200">
          Trending Songs
        </h2>
        {/* Trends */}
        <ContainerScroll hasScrollButtons={true}>
          {trends.map((trend, idx) => (
            <Card
              alt={trend.alt}
              img={trend.image}
              title={trend.title}
              key={idx}
            />
          ))}
        </ContainerScroll>
      </section>
      <section>
        <h2 className=" w-full h-full pl-2 font-semibold text-zinc-200">
          Popular Artists
        </h2>
        <ContainerScroll hasScrollButtons={true}>
          {
            artistas.map((artista, idx) => (
              <Card
              alt={artista.alt}
              img={artista.image}
              title={artista.title}
              key={idx}
              classImg="lg:rounded-full!"
            />
            ))
          }
        </ContainerScroll>
      </section>
      <Footer items={itemsFooter} />
    </section>
  );
}

export default Home;
