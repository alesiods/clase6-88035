/* 
Pasos apra crear y usar el contexto

1) Crear el conexto(puedo darle valor por default)
2) Importar el contexto en la App.
3) Proveer el contecto en el componente App
4) Consumir el contexto en el componente Nieto

*/


import { createContext } from "react";

export const Contexto = createContext(null)