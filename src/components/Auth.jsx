import { useContext, useEffect } from "react";
import UserContext from "../contexts/UserContext";
import { me } from "../services/apiAuth";
import getFileUrl from "../utils/getFileUrl";

function Auth({ children }) {
  const { setUser } = useContext(UserContext);

  useEffect(() => {
    const buscarDados = async () => {
      const { data } = await me();
      if (data?.pic_url) {
        data.pic_url = getFileUrl(data.pic_url);
      }
      setUser(data);
    };
    buscarDados();
  }, []);

  return children;
}

export default Auth;
