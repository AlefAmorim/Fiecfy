import { useContext, useEffect } from "react";
import UserContext from "../contexts/UserContext";
import { Outlet } from "react-router";
import { me } from "../services/apiAuth";

function Auth({children}) {
  const { setUser } = useContext(UserContext);

  useEffect(()=> {
    const buscarDados = async () => {
      const { data } = await me();
      if(!data.pic_url.includes("http") 
        || !data.pic_url.includes("https")) {
          data.pic_url = `${import.meta.env.VITE_BASE_URL_IMAGES}${data.pic_url}`
      }
      setUser(data);
      console.log(data)
    }
    buscarDados();
  }, []);

  return children;
}


export default Auth;