import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Layout from "./components/Layout";
import LogIn from "./pages/LogIn";
import SingUp from "./pages/SingUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="SingUp" element={<SingUp />}/>
        <Route path="LogIn" element={<LogIn />}/>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Search" element={<Search />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
