import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DesignStyles } from './components/DesignStyles';
import { GlossGlitch } from './components/GlossGlitch';
import { FutureWardrobe } from './components/FutureWardrobe';
import { StyleGuide } from './components/StyleGuide';
import { BoldColors } from './components/BoldColors';
import { FinalCall } from './components/FinalCall';
import { Footer } from './components/Footer';

const HERO_IMG = "https://images.pexels.com/photos/7914437/pexels-photo-7914437.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const MODEL1 = "https://images.pexels.com/photos/14283386/pexels-photo-14283386.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";
const MODEL2 = "https://images.pexels.com/photos/3993612/pexels-photo-3993612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function App() {
  return (
    <div className="glamourama">
      <Navbar />
      <Hero heroImg={HERO_IMG} />
      <DesignStyles />
      <GlossGlitch />
      <FutureWardrobe modelImg1={MODEL1} modelImg2={MODEL2} />
      <StyleGuide />
      <BoldColors />
      <FinalCall />
      <Footer />
    </div>
  );
}
