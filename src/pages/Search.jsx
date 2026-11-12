import { generos } from "../mockData/genres";
import Card from "../components/Card";
import Header from "../components/Header";
import InputLabel from "../components/InputLabel";
import { FiSearch } from "react-icons/fi";

function Search() {
  return (
    <section className="w-full z-1 overflow-y-scroll bg-linear-to-t p-4 from-primary from-70% to-[#242424] bg-local lg:rounded-md flex flex-col gap-3">
      <Header className="bg-transparent! flex flex-col w-full">
        <h2 className="w-full text-3xl font-bold text-zinc-100">Search</h2>
        <InputLabel
          className="bg-zinc-100 w-full! text-zinc-950 p-2 md:hidden animate-fadeIn"
          placeholder="What do you want to listen to?"
          icon={<FiSearch size={25} />}
        />
      </Header>
      <section className="w-full grid  grid-cols-[repeat(2,1fr)]   gap-5 justify-center">
        {generos.map((genero) => (
          <Card
            img={genero.img}
            title={genero.nome}
            className={`${genero.color} w-full! relative! rounded-lg! overflow-hidden cursor-pointer transition-colors`}
            classImg=" w-40 h-40 rotate-45 relative  self-end translate-y-[30%] translate-x-[30%]"
            classTitle="self-start absolute text-2xl! font-bold justify-self-start"
          />
        ))}
      </section>
    </section>
  );
}

export default Search;
