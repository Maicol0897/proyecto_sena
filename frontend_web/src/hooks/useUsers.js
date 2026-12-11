// src/hooks/useUsers.js
// useState GUARDA DATOS QUE CAMBIAN Y useEffect EJECUTA CODIGO AL ABRIR LA PANTALLA
import { useState, useEffect } from 'react'
// EL HOOK USA EL CONTROLLER
import UserController from '../controllers/UserController'

// HOOK: GUARDA LOS USUARIOS Y LAS ACCIONES PARA QUE LA VISTA LAS USE
const useUsers = () => {
    // LISTA DE USUARIOS, EMPIEZA VACIA
    const [users, setUsers] = useState([])
    // TRUE MIENTRAS SE ESPERA LA RESPUESTA DE LA API
    const [loading, setLoading] = useState(false)
    // GUARDA EL MENSAJE SI LA CARGA FALLA
    const [error, setError] = useState(null)

    // pide la lista a la API y la guarda
    // SE USA TAMBIEN DESPUES DE CREAR, EDITAR Y BORRAR PARA REFRESCAR LA TABLA
    const loadUsers = () => {
        setLoading(true)
        setError(null)
        // SE PASAN DOS FUNCIONES: LA PRIMERA SI SALE BIEN Y LA SEGUNDA SI SALE MAL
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
    // LOS CORCHETES VACIOS [] HACEN QUE SOLO CORRA UNA VEZ
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadUsers()
    }, [])

    // cada acción recarga la lista si sale bien
    // CREA UN USUARIO Y LUEGO VUELVE A CARGAR LA LISTA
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

    // EDITA UN USUARIO Y LUEGO VUELVE A CARGAR LA LISTA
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

    // BORRA UN USUARIO Y LUEGO VUELVE A CARGAR LA LISTA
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

    // LO QUE LA VISTA PUEDE USAR
    return { users, loading, error, loadUsers, createUser, updateUser, deleteUser }
}

// SE EXPORTA PARA QUE LO USE UsersView
export default useUsers
