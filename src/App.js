import './App.css';
import Navbar from './components/Navbar';
import Homepage from './components/Homepage';
import Card from './components/Card';
import Footer from './components/Footer';

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dubai from './components/Dubai';
import Entertainment from './components/Entertainment';
import Sports from './components/Sports';   
import Bussiness from './components/Bussiness';
function App() {
  return (
    
    <BrowserRouter> 
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/dubai" element={<Dubai />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/business" element={<Bussiness />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

// export default App;

//     <Homepage />
//     {/* <Card/> */}
//     <Footer/>
//     </>
//   );
// }

// export default App;
