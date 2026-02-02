import React from 'react'
import Abuelo from './componentes/Abuelo/Abuelo'
import { Contexto } from './context/context'


//Contexto:

/* 
  Tienen 3 partes:
  -El contexto en si
  -El proveedor de contexto, es un componente que envuelve a toda la app, habilitandola para que reciba datos
  -El consumidor de contexto, es un componente que accede a esos datos globales


*/


const App = () => {

  const herencia = {
    efectivo: 10000000,
    propiedades: 6,
    vehiculos: 10
  }


  return (


    
    <div>

      {/* <Abuelo herencia={herencia}/> */}

      <Contexto.Provider value={herencia}>
      <Abuelo/>
      </Contexto.Provider>

    </div>

  )
}

export default App