
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./modules/dashboard/dashboard";
import SimulationRunner from "./simulations/SimulationRunner";
import Sidebar from "./components/layout/Sidebar";
import EnergyMonitoring from "./modules/energy/EnergyMonitoring";
import UtilitiesMonitoring from "./modules/utilities/UtilitiesMonitoring";
import Historical from "./modules/historical/Historical";
import DigitalTwin from "./modules/digital-twin/DigitalTwin";

function App() {
  return (
    <BrowserRouter>
      <SimulationRunner />

      <div className="flex min-h-screen bg-[#080D1B]">
        <Sidebar />

        <div className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/energy" element={<EnergyMonitoring />} />
            <Route path="/utilities" element={<UtilitiesMonitoring />} />
            <Route path="/historical" element={<Historical />} />
            <Route path="/digital-twin" element={<DigitalTwin />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
