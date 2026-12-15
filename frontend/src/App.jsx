import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from "./pages/Dashboard.jsx";
import NewAppointment from "./pages/Client/NewAppointment";
import MyAppointments from "./pages/Client/MyAppointments";
import { AuthProvider } from './context/AuthContext.jsx';
import ClientProfile from './pages/Client/ClientProfile.jsx';
import SalonManagement from "./pages/Salon/SalonManagement";
import SalonProfile from "./pages/Salon/SalonProfile";
import SalonReservations from "./pages/Salon/SalonReservations";

function App() {

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<ClientProfile />} />
          <Route path="/appointments/new" element={<NewAppointment />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/salon/management" element={<SalonManagement />} />
          <Route path="/salon/profile" element={<SalonProfile />} />
          <Route path="/salon/reservations" element={<SalonReservations />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
