import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TankMonitoring from './pages/TankMonitoring';
import WaterQuality from './pages/WaterQuality';
import LeakageDetection from './pages/LeakageDetection';
import Maintenance from './pages/Maintenance';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tanks" element={<TankMonitoring />} />
          <Route path="quality" element={<WaterQuality />} />
          <Route path="leakage" element={<LeakageDetection />} />
          <Route path="maintenance" element={<Maintenance />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
