// src/services/httpService.js
// TRAE LA DIRECCION BASE DE LA API
import API_CONFIG from '../config/api'

// OBJETO CON UNA FUNCION POR CADA METODO HTTP, TODAS USAN FETCH
const httpService = {
    // GET: PIDE DATOS A LA API (EQUIVALE A SELECT)
    async get(endpoint) {
        // FETCH LLAMA A LA API Y AWAIT ESPERA LA RESPUESTA
        const response = await fetch(API_CONFIG.BASE_URL + endpoint)
        // SI LA API RESPONDE CON ERROR SE LANZA UN ERROR PARA QUE LO ATRAPE EL CATCH
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
        // CONVIERTE LA RESPUESTA A UN OBJETO DE JAVASCRIPT
        return await response.json()
    },

    // crea un registro nuevo
    // POST: ENVIA DATOS NUEVOS (EQUIVALE A INSERT)
    async post(endpoint, data) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
            // METODO QUE INDICA QUE SE CREA UN REGISTRO
            method: 'POST',
            // AVISA A LA API QUE LOS DATOS VAN EN FORMATO JSON
            headers: { 'Content-Type': 'application/json' },
            // CONVIERTE EL OBJETO A TEXTO JSON PARA ENVIARLO
            body: JSON.stringify(data),
        })
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
        return await response.json()
    },

    // cambia un registro que ya existe
    // PUT: REEMPLAZA UN REGISTRO QUE YA EXISTE (EQUIVALE A UPDATE)
    async put(endpoint, data) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
            // METODO QUE INDICA QUE SE CAMBIA UN REGISTRO
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
        return await response.json()
    },

    // borra un registro, no devuelve datos
    // DELETE: BORRA UN REGISTRO (EQUIVALE A DELETE)
    async delete(endpoint) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
            // METODO QUE INDICA QUE SE BORRA, NO NECESITA BODY
            method: 'DELETE',
        })
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
    },
}

// SE EXPORTA PARA QUE LO USE EL MODEL
export default httpService
