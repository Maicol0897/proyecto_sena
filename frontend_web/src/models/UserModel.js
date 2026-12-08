// src/models/UserModel.js
import httpService from '../services/httpService'
import API_CONFIG from '../config/api'

const UserModel = {
    // trae todos los usuarios
    async getAllUsers() {
        try {
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            return {
                success: true,
                data: users,
            }
        } catch (error) {
            return {
                success: false,
                error: error.message,
            }
        }
    },

    // crea un usuario, el correo no se puede repetir
    async createUser(user) {
        try {
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            const repetido = users.find((u) => u.correo === user.correo)
            if (repetido) {
                return {
                    success: false,
                    error: 'Ese correo ya está registrado',
                }
            }
            const nuevo = await httpService.post(API_CONFIG.ENDPOINTS.USERS, {
                ...user,
                fechaRegistro: new Date().toISOString().slice(0, 10),
            })
            return {
                success: true,
                data: nuevo,
            }
        } catch (error) {
            return {
                success: false,
                error: error.message,
            }
        }
    },

    // cambia los datos de un usuario
    async updateUser(id, user) {
        try {
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            const repetido = users.find(
                (u) => u.correo === user.correo && u.id !== id
            )
            if (repetido) {
                return {
                    success: false,
                    error: 'Ese correo ya lo tiene otro usuario',
                }
            }
            const cambiado = await httpService.put(
                API_CONFIG.ENDPOINTS.USERS + '/' + id,
                user
            )
            return {
                success: true,
                data: cambiado,
            }
        } catch (error) {
            return {
                success: false,
                error: error.message,
            }
        }
    },

    // borra un usuario
    async deleteUser(id) {
        try {
            await httpService.delete(API_CONFIG.ENDPOINTS.USERS + '/' + id)
            return {
                success: true,
            }
        } catch (error) {
            return {
                success: false,
                error: error.message,
            }
        }
    },
}

export default UserModel
