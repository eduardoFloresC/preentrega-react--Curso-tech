import React from 'react'
import { Link } from 'react-router-dom'

function Servicios() {
  return (
    <div>
        <h1>Servicios</h1>
        <hr />
        <p>En DuelZone Goken, creemos que cada carta cuenta una historia y cada jugador tiene su propio estilo de juego. Nos apasionan los Trading Card Games como Yu-Gi-Oh!, Magic: The Gathering y Mitos y Leyendas, y por eso ofrecemos un espacio donde podés encontrar desde cartas sueltas hasta mazos completos, accesorios y ediciones especiales. Ya seas coleccionista o competidor, vas a descubrir un catálogo pensado para potenciar tus estrategias y ampliar tu colección. Nuestro compromiso es brindarte una atención personalizada, productos originales y envíos rápidos a todo el país. Prepará tu mazo, reuní a tus amigos y viví la experiencia de los TCG con nosotros, donde cada jugada puede cambiar el destino del duelo.</p>
        <Link to="/"><button>Volver al Inicio</button></Link>

    </div>
  )
}

export default Servicios