import './NuestraComida.css'
import AjiDeLengua from '../assets/ajiDeLengua.jpg';
import Locro from '../assets/locro.jpg';
import Pipian from '../assets/pipian.jpg';
import Majao from '../assets/majaoBatido.jpg';
import Rapi from '../assets/rapi.jpg';
import Pacumuto from '../assets/pacumuto.jpg';

const platos = [
    { nombre: 'Aji de lengua', imagen: AjiDeLengua },
    { nombre: 'Locro', imagen: Locro },
    { nombre: 'Pipian', imagen: Pipian },
    { nombre: 'Majao' , imagen: Majao },
    { nombre: 'Rapi al jugo' , imagen: Rapi },
    { nombre: 'Pacumuto' , imagen: Pacumuto },
];

function NuestraComida({ t }) {
    return (
        <section className='NuestraComida' id='platos'>
            <h2>{t.nuestraComida.titulo}</h2>
            <p>{t.nuestraComida.texto}</p>

            <div className='Galeria'>
                {platos.map((plato) => (
                    <div className='Plato-card' key={plato.nombre}>
                        <img src={plato.imagen} alt={plato.nombre} />
                        <p>{plato.nombre}</p>
                    </div>    
                ))}
            </div>
        </section>
    );
}

export default NuestraComida;