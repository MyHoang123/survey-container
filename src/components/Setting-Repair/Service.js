import axiosClient from '@/api/axiosClient'

export function getRepair() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-repair').then((response) => {
            resolve(response.data)
        })
    })
}

export function getComID() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-repair/com').then((response) => {
            resolve(response.data)
        })
    })
}

export function getRepID() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-repair/rep').then((response) => {
            resolve(response.data)
        })
    })
}

export function addRepair(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/setting-repair', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateRepair(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/setting-repair/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/setting-repair/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
