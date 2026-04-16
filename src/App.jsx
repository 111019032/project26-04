import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./home";
import Intro1 from "./intro1";   
import Intro2 from "./intro2";   
import Intro3 from "./intro3";   
import Intro4 from "./intro4";   
import Intro5 from "./intro5";   

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/intro1" element={<Intro1 />} />
        <Route path="/intro2" element={<Intro2 />} />
        <Route path="/intro3" element={<Intro3 />} />
        <Route path="/intro4" element={<Intro4 />} />
        <Route path="/intro5" element={<Intro5 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;