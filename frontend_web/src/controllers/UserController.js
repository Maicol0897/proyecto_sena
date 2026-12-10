// src/controllers/UserController.js
import UserModel from '../models/UserModel'

const UserController = {
    async getAllUsers(onSuccess, onError) {
        const result = await UserModel.getAllUsers()
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async createUser(user, onSuccess, onError) {
        // los campos obligatorios se revisan antes de pedir
        if (!user.nombre || !user.correo || !user.rol) {
            onError('Completa nombre, correo y rol')
            return
        }
        const result = await UserModel.createUser(user)
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async updateUser(id, user, onSuccess, onError) {
        if (!user.nombre || !user.correo || !user.rol) {
            onError('Completa nombre, correo y rol')
            return
        }
        const result = await UserModel.updateUser(id, user)
        if (result.success) {
            onSuccess(result.data)
        } else {
            onError(result.error)
        }
    },

    async deleteUser(id, onSuccess, onError) {
        const result = await UserModel.deleteUser(id)
        if (result.success) {
            onSuccess()
        } else {
            onError(result.error)
        }
    },
}

export default UserController
