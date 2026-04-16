import axiosClient from '@/api/axiosClient'

export function getUser() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/user').then((response) => {
            resolve(response.data)
        })
    })
}

export function getUserGroup() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/user/user-group').then((response) => {
            resolve(response.data)
        })
    })
}

export function addNewUser(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/user', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateUser(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/user/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteUser(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/user/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
