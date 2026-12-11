// src/controllers/UserController.js
// EL CONTROLLER USA EL MODEL PARA HABLAR CON LA API
import UserModel from '../models/UserModel'

// EL CONTROLLER REVISA LOS DATOS Y AVISA A LA VISTA CON onSuccess (BIEN) U onError (MAL)
const UserController = {
    async getAllUsers(onSuccess, onError) {
        // PIDE LOS USUARIOS AL MODEL
        const result = await UserModel.getAllUsers()
        // SI SALIO BIEN ENTREGA LOS DATOS, SI NO ENTREGA EL ERROR
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async createUser(user, onSuccess, onError) {
        // los campos obligatorios se revisan antes de pedir
        // SI FALTA ALGUN CAMPO OBLIGATORIO SE AVISA Y NO SE CONTINUA
        if (!user.correo || !user.password || !user.correoRecuperacion || !user.rol || !user.sede || !user.estado || !user.nombres
            || !user.apellidos || !user.tipoDocumento || !user.documento) {
            onError('Completa todos los campos obligatorios')
            return
        }
        // SI LOS CAMPOS ESTAN COMPLETOS SE LE PIDE AL MODEL CREAR EL USUARIO
        const result = await UserModel.createUser(user)
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async updateUser(id, user, onSuccess, onError) {
        // SI FALTA NOMBRE, CORREO O ROL SE AVISA Y NO SE CONTINUA
        if (!user.nombre || !user.correo || !user.rol) {
            onError('Completa nombre, correo y rol')
            return
        }
        // EL MODEL CAMBIA EL USUARIO QUE TIENE ESE ID
        const result = await UserModel.updateUser(id, user)
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async deleteUser(id, onSuccess, onError) {
        // EL MODEL BORRA EL USUARIO, NO DEVUELVE DATOS
        const result = await UserModel.deleteUser(id)
        if (result.success) {
            onSuccess()
        } else {
            onError(result.error)
        }
    },
}

// SE EXPORTA PARA QUE LO USE EL HOOK
export default UserController
