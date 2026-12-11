import './Hero.css';
import fondoHero from '../assets/portada1.jpg';

function Hero ({ t }) {
    return (
        <section className='Hero' style={{ backgroundImage: `url(${fondoHero})` }}>
            <div className='Hero-overlay'>
                <h2>{t.hero.titulo}</h2>
                <p>{t.hero.subtitulo}</p>
            </div>
        </section>
    );
}

export default Hero;
