import { useState } from "react";
import translations from './translations';
import Header from './components/Header';
import Hero from './components/Hero';
import QuienesSomos from './components/QuienesSomos';
import NuestraComida from './components/NuestraComida';
import Atendemos from './components/Atendemos';
import Ubicanos from './components/Ubicanos';
import AccionesRapidas from './components/AccionesRapidas';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [idioma, setIdioma] = useState ('es');
  const t = translations[idioma];
  return (
    <div className="App">
      <Header t={t} idioma={idioma} setIdioma={setIdioma} />
      <Hero t={t} />
      <AccionesRapidas t={t} />
      <QuienesSomos t={t} />
      <NuestraComida t={t} />
      <Atendemos t={t} />
      <Ubicanos t={t} />
      <Footer />
    </div>


  );
}

export default App;
