import './App.css'
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageLoader from './Components/UI/PageLoader';

// Home is a named export, so we map it to `default` for lazy() to work
const Home = lazy(() =>
  import('./Components/Pages/Home').then((module) => ({ default: module.Home }))
);


const About = lazy(() => import('./Components/Pages/about'));
const Services = lazy(() => import('./Components/Pages/services'));
const Project = lazy(() => import('./Components/Pages/project'));
const Blog = lazy(() => import('./Components/Pages/blog'));
const Team = lazy(() => import('./Components/Pages/team'));
const Contact = lazy(() => import('./Components/Pages/contact'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/project" element={<Project />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;