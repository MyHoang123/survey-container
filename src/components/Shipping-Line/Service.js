import axiosClient from '@/api/axiosClient'

export function getShippingLine() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/shipping-line').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getTariffGroup() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/shipping-line/tariff-group').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function addNewShippingLine(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/shipping-line', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateShippingLine(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/shipping-line/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteShippingLine(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/shipping-line/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
