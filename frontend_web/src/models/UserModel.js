// src/models/UserModel.js
// SERVICIO QUE HACE LAS LLAMADAS A LA API
import httpService from '../services/httpService'
// RUTAS DE LA API
import API_CONFIG from '../config/api'

// EL MODEL HABLA CON LA API Y SIEMPRE DEVUELVE success (TRUE O FALSE) Y data O error
const UserModel = {
    // trae todos los usuarios
    async getAllUsers() {
        // TRY INTENTA HACER LA LLAMADA Y SI FALLA PASA AL CATCH
        try {
            // PIDE LA LISTA DE USUARIOS A LA API
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            // SI TODO SALIO BIEN DEVUELVE LOS USUARIOS
            return {
                success: true,
                data: users,
            }
        // SI ALGO FALLA DEVUELVE EL MENSAJE DE ERROR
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
            // TRAE TODOS LOS USUARIOS PARA COMPARAR CORREOS
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            // BUSCA SI YA EXISTE UN USUARIO CON ESE CORREO
            const repetido = users.find((u) => u.correo === user.correo)
            // SI YA EXISTE NO SE CREA Y SE DEVUELVE EL ERROR
            if (repetido) {
                return {
                    success: false,
                    error: 'Ese correo ya está registrado',
                }
            }
            // ENVIA EL USUARIO A LA API Y LE AGREGA LA FECHA DE REGISTRO
            const nuevo = await httpService.post(API_CONFIG.ENDPOINTS.USERS, {
                // COPIA TODOS LOS DATOS DEL FORMULARIO
                ...user,
                // FECHA DE HOY EN FORMATO AAAA-MM-DD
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
            // TRAE TODOS LOS USUARIOS PARA COMPARAR CORREOS
            const users = await httpService.get(API_CONFIG.ENDPOINTS.USERS)
            // BUSCA OTRO USUARIO CON EL MISMO CORREO (u.id !== id EXCLUYE AL MISMO USUARIO)
            const repetido = users.find(
                (u) => u.correo === user.correo && u.id !== id
            )
            // SI OTRO USUARIO TIENE ESE CORREO NO SE CAMBIA
            if (repetido) {
                return {
                    success: false,
                    error: 'Ese correo ya lo tiene otro usuario',
                }
            }
            // ENVIA LOS DATOS NUEVOS A LA RUTA /users/ID DEL USUARIO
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
            // BORRA EL USUARIO CON ESE ID EN LA API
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

// SE EXPORTA PARA QUE LO USE EL CONTROLLER
export default UserModel
