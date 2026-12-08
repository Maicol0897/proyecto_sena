// src/hooks/useUsers.js
import { useState, useEffect } from 'react'
import UserController from '../controllers/UserController'

const useUsers = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // pide la lista a la API y la guarda
    const loadUsers = () => {
        setLoading(true)
        setError(null)
        UserController.getAllUsers(
            (data) => {
                setUsers(data)
                setLoading(false)
            },
            (err) => {
                setError(err)
                setLoading(false)
            }
        )
    }

    // al abrir la pantalla carga la lista una sola vez
    useEffect(() => {
        loadUsers()
    }, [])

    // cada acción recarga la lista si sale bien
    const createUser = (user, onSuccess, onError) => {
        UserController.createUser(
            user,
            (data) => {
                loadUsers()
                onSuccess(data)
            },
            onError
        )
    }

    const updateUser = (id, user, onSuccess, onError) => {
        UserController.updateUser(
            id,
            user,
            (data) => {
                loadUsers()
                onSuccess(data)
            },
            onError
        )
    }

    const deleteUser = (id, onSuccess, onError) => {
        UserController.deleteUser(
            id,
            () => {
                loadUsers()
                onSuccess()
            },
            onError
        )
    }

    return { users, loading, error, loadUsers, createUser, updateUser, deleteUser }
}

export default useUsers
