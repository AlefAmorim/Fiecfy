import { useLocation, useSearchParams } from "react-router";

export function useSearchTerm() {
  const { pathname } = useLocation();
  const [searchParams,setSearchParams] = useSearchParams();

   const searchHandler = (e) => {
    if(pathname === "/Search") {
      const { value } = e.target;
      setTimeout(async () => {
       setSearchParams({ term: value || ""});
     }, 800);
    }
  };

  return {
    searchHandler,
    term: searchParams.get("term")
  }
}