import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
  const [wiproReports, setWiproReports] = useState([]);
  const [tcsReports, setTcsReports] = useState([]);

  const API_BASE = "http://localhost:5000/reports"; // backend URL

  // ✅ Fetch Wipro and TCS reports from backend
  const fetchReports = async () => {
    try {
      const wiproRes = await axios.get(`${API_BASE}/wipro`);
      const tcsRes = await axios.get(`${API_BASE}/tcs`);
      setWiproReports(wiproRes.data || []);
      setTcsReports(tcsRes.data || []);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // ✅ Add a new report (Wipro or TCS)
  const addReport = async (report) => {
    try {
      const type = report.type; // "wipro" or "tcs"
      await axios.post(`${API_BASE}/${type}`, report);
      // Update local state
      if (type === "wipro") setWiproReports(prev => [...prev, report]);
      if (type === "tcs") setTcsReports(prev => [...prev, report]);
    } catch (error) {
      console.error("Failed to add report:", error);
    }
  };

  // ✅ Clear reports (backend + frontend)
  const clearReports = async (type) => {
    try {
      await axios.delete(`${API_BASE}/${type}`);
      if (type === "wipro") setWiproReports([]);
      if (type === "tcs") setTcsReports([]);
    } catch (error) {
      console.error("Failed to clear reports:", error);
    }
  };

  return (
    <ReportContext.Provider
      value={{
        wiproReports,
        tcsReports,
        addReport,
        clearReports,
        fetchReports,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
};
