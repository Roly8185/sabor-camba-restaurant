import './Atendemos.css';

function Atendemos({ t }) {
    return (
        <section className='Atendemos' id='atendemos'>
            <h2>{t.atendemos.titulo}</h2>
            <div className='Horario-box'>
                <p>🕐 {t.atendemos.almuerzo}</p>
                <p>🌙 {t.atendemos.cena}</p>
            </div>
            
        </section>
    );
}

export default Atendemos;