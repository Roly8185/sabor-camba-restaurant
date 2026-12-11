import './Ubicanos.css';

function Ubicanos ({ t }) {
    return (
        <section className='Ubicanos' id='ubicanos'>
            <h2>{t.ubicanos.titulo}</h2>
            <p>{t.ubicanos.direccion}</p>

            <div className='Mapa-container'>
                <iframe
                    title='Ubicación Sabor Camba'
                    src='https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d857.0562376136074!2d-63.19375969875791!3d-17.767556436317133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1ses-419!2sbo!4v1789093629797!5m2!1ses-419!2sbo" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin'
                    width='100%'
                    height='350'
                    style={{ border: 0 }}
                    allowFullScreen=''
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'                
                ></iframe>
            </div>

            
            <a  href='https://www.google.com/maps/search/?api=1&query=Equipetrol+Santa+Cruz+de+la+Sierra+Bolivia'
                target='_blank'
                rel='noopener noreferrer'
                className='Ver-mapa-link'
            >
                {t.ubicanos.verMapa}
            </a>
        </section>
    );
}

export default Ubicanos;