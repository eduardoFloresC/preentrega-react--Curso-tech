import React from "react";

function Inicio() {
  return (
    <>
      <div className="fondo-hero">
        <div className="contenedor-centrado">
          <h1>Duel Zone Goken| Juegos de Cartas TCG | </h1>
          <hr />
          <main>
            <p>
              “Construí tu mazo, desatá tu estrategia y enfrentá a otros
              duelistas en el apasionante mundo de los juegos de cartas
              coleccionables.
            </p>{" "}
            <p>
              Jugá, coleccioná y competí: los TCG combinan táctica, suerte y
              pasión en cada partida.
            </p>
          </main>

          <img
            className="hero"
            src="https://images.pexels.com/photos/7809125/pexels-photo-7809125.jpeg"
          ></img>
          <br />
          <img
            src="https://images.pexels.com/photos/31296167/pexels-photo-31296167.jpeg"
            width="20%"
          ></img>
          <img
            src="https://images.pexels.com/photos/20131195/pexels-photo-20131195.jpeg"
            width="20%"
          ></img>
          <br />
          
          

          <br />
          <a href="https://www.yugioh-card.com/lat-am/" target="_blank">
            YU Gi Oh! Latam - <b>KONAMI</b>
          </a>
        </div>
      </div>
    </>
  );
}

export default Inicio;
