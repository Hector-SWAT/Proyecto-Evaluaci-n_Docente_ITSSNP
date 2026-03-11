import api from "./api"

export const obtenerPreguntas=()=>{

  return api.get("/evaluacion/preguntas")

}

export const responderPregunta=(data)=>{

  return api.post("/evaluacion/responder",data)

}