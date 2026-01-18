import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import DashboardLayout from './components/DashboardLayout/DashboardLayout';
import Home from './pages/Home/Home';
import Services from './pages/Services/Services';
import Boutique from './pages/Boutique/Boutique';
import MentionsLegales from './pages/MentionsLegales/MentionsLegales';
import Confidentialite from './pages/Confidentialite/Confidentialite';
import Contact from './pages/Contact/Contact';
import GaragesPremium from './pages/GaragesPremium/GaragesPremium';
import FAQ from './pages/FAQ/FAQ';
import CGV from './pages/CGV/CGV';
import Abonnement from './pages/Abonnement/Abonnement';
import InscriptionGaragiste from './pages/InscriptionGaragiste/InscriptionGaragiste';
import DashboardGaragiste from './pages/DashboardGaragiste/DashboardGaragiste';
import DemandesGaragiste from './pages/DemandesGaragiste/DemandesGaragiste';
import LocalisationGaragiste from './pages/LocalisationGaragiste/LocalisationGaragiste';
import AudioGaragiste from './pages/AudioGaragiste/AudioGaragiste';
import ProfilGaragiste from './pages/ProfilGaragiste/ProfilGaragiste';
import ParametresGaragiste from './pages/ParametresGaragiste/ParametresGaragiste';
import RechercheGarages from './pages/RechercheGarages/RechercheGarages';
import AdminLayout from './components/AdminLayout/AdminLayout';
import DashboardAdmin from './pages/DashboardAdmin/DashboardAdmin';
import GestionGarages from './pages/GestionGarages/GestionGarages';
import ValidationGarages from './pages/ValidationGarages/ValidationGarages';
import StatistiquesAdmin from './pages/StatistiquesAdmin/StatistiquesAdmin';
import DemandesAdmin from './pages/DemandesAdmin/DemandesAdmin';

// Layout wrapper components
const LayoutWrapper = () => (
  <Layout>
    <Outlet />
  </Layout>
);

const DashboardLayoutWrapper = () => (
  <DashboardLayout>
    <Outlet />
  </DashboardLayout>
);

const AdminLayoutWrapper = () => (
  <AdminLayout>
    <Outlet />
  </AdminLayout>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes avec layout principal */}
        <Route element={<LayoutWrapper />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/garages-premium" element={<GaragesPremium />} />
          <Route path="/recherche-garages" element={<RechercheGarages />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/cgv" element={<CGV />} />
          <Route path="/abonnement" element={<Abonnement />} />
          <Route path="/garagiste/inscription" element={<InscriptionGaragiste />} />
        </Route>

        {/* Routes avec layout dashboard */}
        <Route element={<DashboardLayoutWrapper />}>
          <Route path="/garagiste/dashboard" element={<DashboardGaragiste />} />
          <Route path="/garagiste/demandes" element={<DemandesGaragiste />} />
          <Route path="/garagiste/localisation" element={<LocalisationGaragiste />} />
          <Route path="/garagiste/audio" element={<AudioGaragiste />} />
          <Route path="/garagiste/profil" element={<ProfilGaragiste />} />
          <Route path="/garagiste/parametres" element={<ParametresGaragiste />} />
        </Route>

        {/* Routes avec layout admin */}
        <Route element={<AdminLayoutWrapper />}>
          <Route path="/admin/dashboard" element={<DashboardAdmin />} />
          <Route path="/admin/garages" element={<GestionGarages />} />
          <Route path="/admin/validation" element={<ValidationGarages />} />
          <Route path="/admin/demandes" element={<DemandesAdmin />} />
          <Route path="/admin/statistiques" element={<StatistiquesAdmin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
