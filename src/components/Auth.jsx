import { useContext, useEffect } from "react";
import UserContext from "../contexts/UserContext";
import { Outlet } from "react-router";
import { me } from "../services/apiAuth";
import getImageUrl from "../utils/getImgUrl";

function Auth({ children }) {
  const { setUser } = useContext(UserContext);

  useEffect(() => {
    const buscarDados = async () => {
      const { data } = await me();
      if (data?.pic_url) {
        data.pic_url = getImageUrl(data.pic_url);
      }
      setUser(data);
    };
    buscarDados();
  }, []);

  return children;
}

export default Auth;
