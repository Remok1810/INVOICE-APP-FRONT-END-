import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WiproPage from "./pages/WiproPage";
import TcsPage from "./pages/TcsPage";
import TotalReport from "./pages/TotalReport";
import { ReportProvider } from "./context/ReportContext";
import WiproHistory from "./pages/WiproHistory";
import TCSHistory from "./pages/TcsHistory";
import AppNavbar from "./components/Navbar";
import './theme.css';

function App() {
  return (
    <ReportProvider>
      <Router>
        {/* ✅ Add Navbar here */}
        <AppNavbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wipro" element={<WiproPage />} />
          <Route path="/wipro-history" element={<WiproHistory />} />
          <Route path="/tcs" element={<TcsPage />} />
          <Route path="/total-report" element={<TotalReport />} />
          <Route path="/tcs-history" element={<TCSHistory />} /> 
        </Routes>
      </Router>
    </ReportProvider>
  );
}

export default App;
