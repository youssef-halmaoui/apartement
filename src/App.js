import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ApartementDetails from "./pages/ApartementDetails";

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apartment/:id" element={<ApartementDetails />} />
        </Routes>
        <Footer />
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
