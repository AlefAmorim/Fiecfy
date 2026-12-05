import { useSearchParams } from "react-router";

export function useSearchTerm() {
  const [searchParams,setSearchParams] = useSearchParams();

   const searchHandler = (e) => {
     const { value } = e.target;
     if(!value) return;
     setTimeout(async () => {
      setSearchParams({ term: value });
    }, 800);
  };

  return {
    searchHandler,
    term: searchParams.get("term")
  }
}