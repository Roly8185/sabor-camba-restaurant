import './AccionesRapidas.css';

function AccionesRapidas({ t }) {
    return (
        <section className='AccionesRapidas'>
            <button className='Accion-btn'>
                <svg className='Accion-icono' viewBox='0 0 24 24' width='20' height='20' fill='none'stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                    <rect x='3' y='4' width='18' height='18' rx='2' ry='2'></rect>
                    <line x1='16' y1='2' x2='16' y2='6'></line>
                    <line x1='8' y1='2' x2='8' y2='6'></line>
                    <line x1='3' y1='10' x2='21' y2='10'></line>
                </svg>
                {t.acciones.reservas}
            </button>
            
            <button className='Accion-btn'>
            <svg className="Accion-icono" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
                {t.acciones.delivery}
            </button>

            <button className='Accion-btn'>
            <svg className="Accion-icono" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
                {t.acciones.paraLlevar}
            </button>
        </section>
    );
}

export default AccionesRapidas;