
import { Contexto } from "../../context/context"
import { useContext } from "react"

const Nieto = () => {

    const herencia = useContext(Contexto)

  return (
    <div>
        <p>Mi super herencia es de: {herencia.efectivo}</p>
        <p>Vendi estos departamentos: {herencia.propiedades}</p>
        <p>Tengo autos:{herencia.vehiculos}</p>
    </div>
  )
}

export default Nieto






//UTILIZANDO EL CONSUMER
/* import { Contexto } from "../../context/context";

const Nieto = () => {
  return (
    <Contexto.Consumer>
      {(herencia) => (
        <div>
          <p>Mi super herencia es de: {herencia.efectivo}</p>
          <p>Vendi estos departamentos: {herencia.propiedades}</p>
        </div>
      )}
    </Contexto.Consumer>
  );
};

export default Nieto; */






//UTILIZANDO PROPS DRILLING
/* import React from 'react'

const Nieto = ({herencia}) => {
  return (
    <div>
        <p>Mi super herencia es de: {herencia.efectivo}</p>
        <p>Vendi estos departamentos: {herencia.propiedades}</p>
        <p>Tengo autos:{herencia.vehiculos}</p>
    </div>
  )
}

export default Nieto */
