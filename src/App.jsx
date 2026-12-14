import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import TeamPage from './pages/TeamPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ScrollToTop from './components/common/ScrollToTop';
import { useSiteData } from './hooks/useSiteData';

function LoadingScreen() { return <main className="grid min-h-[60vh] place-items-center"><p className="text-sm text-muted">Loading Tekton Consultancy…</p></main>; }
function ErrorScreen() { return <main className="grid min-h-[60vh] place-items-center px-6 text-center"><div><h1 className="font-display text-3xl font-semibold">Content could not be loaded.</h1><p className="mt-3 text-muted">Please refresh the page or check the data.json file.</p></div></main>; }

export default function App() {
  const { data, loading, error } = useSiteData();
  if (loading) return <LoadingScreen />;
  if (error || !data) return <ErrorScreen />;
  return <BrowserRouter><ScrollToTop /><Header company={data.company}/><Routes>
    <Route path="/" element={<HomePage data={data}/>} />
    <Route path="/about" element={<AboutPage data={data}/>} />
    <Route path="/services" element={<ServicesPage data={data}/>} />
    <Route path="/projects" element={<ProjectsPage data={data}/>} />
    <Route path="/projects/:projectId" element={<ProjectDetailPage data={data}/>} />
    <Route path="/contact" element={<ContactPage data={data}/>} />
    <Route path="/team" element={<TeamPage data={data}/>} />
  </Routes><Footer company={data.company}/></BrowserRouter>;
}
