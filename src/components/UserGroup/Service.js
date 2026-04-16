import axiosClient from '@/api/axiosClient'

export function getUserGroup() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/user-group').then((response) => {
            resolve(response.data)
        })
    })
}

export function addNewUserGroup(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/user-group', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateUserGroup(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/user-group/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteUserGroup(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/user-group/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}

export function getAccessRight(IdGroup) {
    return new Promise((resolve, reject) => {
        axiosClient.get(`/access-right/${IdGroup}`).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateAccessRight(DataUpdate) {
    return new Promise((resolve, reject) => {
        axiosClient.put('/access-right',DataUpdate).then((response) => {
            resolve(response.data)
        })
    })
}
