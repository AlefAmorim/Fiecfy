import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import { Navigate, Outlet, useOutletContext } from "react-router";

function Protected({children}){
  const { user} = useContext(UserContext);
  const { notWidthLg } = useOutletContext();

  if(!user) return <Navigate to="/"/>
  return <Outlet context={{notWidthLg}}/>;
}

export default Protected;