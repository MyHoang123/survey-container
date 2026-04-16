import axiosClient from '@/api/axiosClient'

export function getTariffGroup() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/tariff-group').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function addNewTariffGroup(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/tariff-group', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateTariffGroup(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/tariff-group/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteTariffGroup(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/tariff-group/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
