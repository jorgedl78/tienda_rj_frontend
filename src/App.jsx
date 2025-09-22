import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Nvar";
import TailwindTest from "./components/TailwindTest";
import Garments from "./pages/Garments";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/garmetns" element={<Garments />} />
          <Route path="/tailwindtest" element={<TailwindTest />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
