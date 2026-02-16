import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";

import Home from "./pages/Home.jsx";
import Welcome from "./pages/Welcome.jsx";
import Checkin from "./pages/Checkin.jsx";
import Wifi from "./pages/Wifi.jsx";
import AirConditioning from "./pages/AirConditioning.jsx";
import Jacuzzi from "./pages/Jacuzzi.jsx";
import BBQ from "./pages/BBQ.jsx";
import Cleaning from "./pages/Cleaning.jsx";
import Rules from "./pages/Rules.jsx";
import Checkout from "./pages/Checkout.jsx";
import Emergency from "./pages/Emergency.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/welcome" element={<Welcome />} />
        <Route path="/checkin" element={<Checkin />} />
        <Route path="/wifi" element={<Wifi />} />
        <Route path="/air-conditioning" element={<AirConditioning />} />
        <Route path="/jacuzzi" element={<Jacuzzi />} />
        <Route path="/bbq" element={<BBQ />} />
        <Route path="/cleaning" element={<Cleaning />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/emergency" element={<Emergency />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
