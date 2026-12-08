// src/services/httpService.js
import API_CONFIG from '../config/api'

const httpService = {
    async get(endpoint) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint)
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
        return await response.json()
    },

    // crea un registro nuevo
    async post(endpoint, data) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
        return await response.json()
    },

    // cambia un registro que ya existe
    async put(endpoint, data) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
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
    async delete(endpoint) {
        const response = await fetch(API_CONFIG.BASE_URL + endpoint, {
            method: 'DELETE',
        })
        if (!response.ok) {
            throw new Error('Error HTTP: ' + response.status)
        }
    },
}

export default httpService
