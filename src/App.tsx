import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./component/Header";
import Home from "./component/Home";
import Movies from "./component/Movies";
import MainFooter from "./component/MainFooter";
import MoviesOpen from "./component/MoviesOpen";
import Watch from "./component/Watch";
import Support from "./component/support";
import Subscription from "./component/Subscription";
import FreeTrial from "./component/FreeTrial";
import CustomCursor from "./component/CustomCursor";

function App() {
  // const location = useLocation(
  return (
      <>
     
    <Router>
       <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie__open" element={<MoviesOpen />} />
        <Route path="/Watch" element={<Watch />} />
        <Route path="/support" element={<Support />} />
        <Route path="/subscription" element={<Subscription />} />
      </Routes>
      <FreeTrial />
      <MainFooter />
    </Router>
    </>
  );
}

export default App;
