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
import MotosPremium from './pages/MotosPremium/MotosPremium';
import VulcanisateursPremium from './pages/VulcanisateursPremium/VulcanisateursPremium';
import FAQ from './pages/FAQ/FAQ';
import CGV from './pages/CGV/CGV';
import Abonnement from './pages/Abonnement/Abonnement';
import InscriptionGaragiste from './pages/InscriptionGaragiste/InscriptionGaragiste';
import InscriptionMoto from './pages/InscriptionMoto/InscriptionMoto';
import InscriptionVulcanisateur from './pages/InscriptionVulcanisateur/InscriptionVulcanisateur';
import DashboardGaragiste from './pages/DashboardGaragiste/DashboardGaragiste';
import DashboardMoto from './pages/DashboardMoto/DashboardMoto';
import DashboardVulcanisateur from './pages/DashboardVulcanisateur/DashboardVulcanisateur';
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
import UtilisateursAdmin from './pages/UtilisateursAdmin/UtilisateursAdmin';
import ParametresAdmin from './pages/ParametresAdmin/ParametresAdmin';
import AdminLogin from './pages/AdminLogin/AdminLogin';
import GaragisteLogin from './pages/GaragisteLogin/GaragisteLogin';
import Connexion from './pages/Connexion/Connexion';
import SoumettreTemoignage from './pages/SoumettreTemoignage/SoumettreTemoignage';
import TemoignagesAdmin from './pages/TemoignagesAdmin/TemoignagesAdmin';
import PaiementAbonnement from './pages/PaiementAbonnement/PaiementAbonnement';
import RequireAdminAuth from './components/RequireAdminAuth';
import RequireGarageAuth from './components/RequireGarageAuth';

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
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/garagiste/login" element={<GaragisteLogin />} />
        <Route path="/moto/login" element={<GaragisteLogin />} />
        <Route path="/vulcanisateur/login" element={<GaragisteLogin />} />

        {/* Routes avec layout principal */}
        <Route element={<LayoutWrapper />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/garages-premium" element={<GaragesPremium />} />
          <Route path="/motos-premium" element={<MotosPremium />} />
          <Route path="/vulcanisateurs-premium" element={<VulcanisateursPremium />} />
          <Route path="/recherche-garages" element={<RechercheGarages />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/cgv" element={<CGV />} />
          <Route path="/abonnement" element={<Abonnement />} />
          <Route path="/garagiste/inscription" element={<InscriptionGaragiste />} />
          <Route path="/moto/inscription" element={<InscriptionMoto />} />
          <Route path="/vulcanisateur/inscription" element={<InscriptionVulcanisateur />} />
          <Route path="/temoignage" element={<SoumettreTemoignage />} />
          <Route path="/connexion" element={<Connexion />} />
        </Route>

        {/* Routes avec layout dashboard - Garages */}
        <Route element={<RequireGarageAuth><DashboardLayoutWrapper /></RequireGarageAuth>}>
          <Route path="/garagiste/dashboard" element={<DashboardGaragiste />} />
          <Route path="/garagiste/demandes" element={<DemandesGaragiste />} />
          <Route path="/garagiste/localisation" element={<LocalisationGaragiste />} />
          <Route path="/garagiste/audio" element={<AudioGaragiste />} />
          <Route path="/garagiste/profil" element={<ProfilGaragiste />} />
          <Route path="/garagiste/parametres" element={<ParametresGaragiste />} />
          <Route path="/garagiste/abonnement" element={<PaiementAbonnement />} />
          
          {/* Routes pour Mécaniciens Moto */}
          <Route path="/moto/dashboard" element={<DashboardMoto />} />
          <Route path="/moto/demandes" element={<DemandesGaragiste />} />
          <Route path="/moto/localisation" element={<LocalisationGaragiste />} />
          <Route path="/moto/audio" element={<AudioGaragiste />} />
          <Route path="/moto/profil" element={<ProfilGaragiste />} />
          <Route path="/moto/parametres" element={<ParametresGaragiste />} />
          <Route path="/moto/abonnement" element={<PaiementAbonnement />} />
          
          {/* Routes pour Vulcanisateurs */}
          <Route path="/vulcanisateur/dashboard" element={<DashboardVulcanisateur />} />
          <Route path="/vulcanisateur/demandes" element={<DemandesGaragiste />} />
          <Route path="/vulcanisateur/localisation" element={<LocalisationGaragiste />} />
          <Route path="/vulcanisateur/audio" element={<AudioGaragiste />} />
          <Route path="/vulcanisateur/profil" element={<ProfilGaragiste />} />
          <Route path="/vulcanisateur/parametres" element={<ParametresGaragiste />} />
          <Route path="/vulcanisateur/abonnement" element={<PaiementAbonnement />} />
        </Route>

        {/* Routes avec layout admin */}
        <Route element={<RequireAdminAuth><AdminLayoutWrapper /></RequireAdminAuth>}>
          <Route path="/admin/dashboard" element={<DashboardAdmin />} />
          <Route path="/admin/garages" element={<GestionGarages />} />
          <Route path="/admin/validation" element={<ValidationGarages />} />
          <Route path="/admin/demandes" element={<DemandesAdmin />} />
          <Route path="/admin/utilisateurs" element={<UtilisateursAdmin />} />
          <Route path="/admin/statistiques" element={<StatistiquesAdmin />} />
          <Route path="/admin/parametres" element={<ParametresAdmin />} />
          <Route path="/admin/temoignages" element={<TemoignagesAdmin />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
