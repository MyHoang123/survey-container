import axiosClient from '@/api/axiosClient'

export function getRepair() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-com').then((response) => {
            resolve(response.data)
        })
    })
}

export function addRepair(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/setting-com', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateRepair(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/setting-com/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/setting-com/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
