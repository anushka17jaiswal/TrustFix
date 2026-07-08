import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ServiceDetails from "./pages/ServiceDetails";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import Tracking from "./pages/Tracking";
import About from "./pages/About";
import Login from "./pages/Login";
import ProfessionalLogin from "./pages/ProfessionalLogin";
import Dashboard from "./pages/Dashboard";
import ActiveJob from "./pages/ActiveJob";
import Completed from "./pages/Completed";
import Profile from "./pages/Profile";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProfessionalRegister from "./pages/ProfessionalRegister";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/pro/login" element={<ProfessionalLogin />} />
<Route path="/pro/dashboard" element={<Dashboard />} />
<Route path="/active-job" element={<ActiveJob />} />
<Route path="/completed" element={<Completed />} />
<Route path="/profile" element={<Profile />} />
<Route path="/dashboard" element={<CustomerDashboard />} />
<Route
  path="/pro/register"
  element={<ProfessionalRegister />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;