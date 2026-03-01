import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './layout/Sidebar';
import { IntelligencePanel } from './layout/IntelligencePanel';
import Dashboard from './pages/Dashboard';
import Intelligence from './pages/Intelligence';
import Workflow from './pages/Workflow';
import Memory from './pages/Memory';
import Finance from './pages/Finance';
import Sponsors from './pages/Sponsors';
import Team from './pages/Team';
import Logistics from './pages/Logistics';
import Forecast from './pages/Forecast';
import Simulation from './pages/Simulation';
import RiskRadar from './pages/RiskRadar';
import SectorModules from './pages/SectorModules';
import DocumentationEngine from './pages/DocumentationEngine';
import ResourceMarketplace from './pages/ResourceMarketplace';
import ImpactTracker from './pages/ImpactTracker';
import Reports from './pages/Reports';
import Explain from './pages/Explain';
import Overview from './pages/Overview';
import Taxonomy from './pages/Taxonomy';

import Copilot from './components/Copilot';

export default function App() {
  return (
    <Router>
      <div className="command-grid min-h-screen bg-navy-900 text-slate-200">
        <Sidebar />
        
        <main className="flex flex-col min-w-0 h-screen overflow-hidden bg-navy-900/50">
          <div className="flex-1 overflow-y-auto terminal-scrollbar">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/taxonomy" element={<Taxonomy />} />
              <Route path="/intelligence" element={<Intelligence />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/workflow" element={<Workflow />} />
              <Route path="/team" element={<Team />} />
              <Route path="/logistics" element={<Logistics />} />
              <Route path="/forecast" element={<Forecast />} />
              <Route path="/simulation" element={<Simulation />} />
              <Route path="/radar" element={<RiskRadar />} />
              <Route path="/modules" element={<SectorModules />} />
              <Route path="/docs" element={<DocumentationEngine />} />
              <Route path="/marketplace" element={<ResourceMarketplace />} />
              <Route path="/impact" element={<ImpactTracker />} />
              <Route path="/memory" element={<Memory />} />
              <Route path="/explain" element={<Explain />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </div>
        </main>

        <IntelligencePanel />
      </div>
    </Router>
  );
}
