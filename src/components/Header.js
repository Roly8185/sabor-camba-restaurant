import './Header.css';

function Header ({ t, idioma, setIdioma }) {
    return (
        <header className='Header'>
            <div className='Header-top'>
                <h1>Sabor Camba</h1>

                <div className='Header-idioma'>
                    <button
                        onClick={() => setIdioma('es')}
                        className={idioma === 'es' ? 'activo' : ''}
                    >
                        ES
                    </button>
                    <button
                        onClick={() => setIdioma('en')}
                        className={idioma === 'en' ? 'activo' : ''}
                    >
                        EN
                    </button>
                </div>
            </div>
            
            <nav className='Header-nav'>
                <a href='#somos'>{t.nav.quienesSomos}</a>
                <a href='#platos'>{t.nav.nuestraComida}</a>
                <a href='#atendemos'>{t.nav.atendemos}</a>
                <a href='#ubicanos'>{t.nav.ubicanos}</a>
            </nav>
        </header>
    );
}

export default Header;