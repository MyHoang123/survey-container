import axiosClient from '@/api/axiosClient'

export function getTariff() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/tariff').then((response) => {
            resolve(response.data.data)
        })
    })
}
export function getTariffGroup() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/tariff/tariff-group').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getComID() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-com').then((response) => {
            resolve(response.data)
        })
    })
}

export function getRepID() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/repair').then((response) => {
            resolve(response.data)
        })
    })
}

export function addNewTariff(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/tariff', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function addNewTariffExcel(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/tariff/excel', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateTariff(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/tariff/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteTariff(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/tariff/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
