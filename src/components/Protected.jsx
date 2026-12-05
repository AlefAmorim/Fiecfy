import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import { Navigate, Outlet } from "react-router";

function Protected({children}){
  const { user} = useContext(UserContext);

  if(!user) return <Navigate to="/"/>
  console.log(user)
  return <Outlet/>;
}

export default Protected;