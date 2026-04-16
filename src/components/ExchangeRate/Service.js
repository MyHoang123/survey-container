import axiosClient from '@/api/axiosClient'

export function getExchangeRate() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/exchange-rate').then((response) => {
            resolve(response.data)
        })
    })
}

export function updateExchangeRate(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/exchange-rate/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}
