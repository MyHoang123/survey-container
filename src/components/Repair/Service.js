import axiosClient from '@/api/axiosClient'

export function getRepair() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/repair').then((response) => {
            resolve(response.data)
        })
    })
}

export function addRepair(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/repair', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateRepair(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/repair/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/repair/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
