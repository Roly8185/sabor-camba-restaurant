import './QuienesSomos.css';

function QuienesSomos ({ t }) {
    return (
        <section className='QuienesSomos' id='somos'>
            <h2>{t.quienesSomos.titulo}</h2>
            <p>{t.quienesSomos.texto}</p>
        </section>
    );
}

export default QuienesSomos;