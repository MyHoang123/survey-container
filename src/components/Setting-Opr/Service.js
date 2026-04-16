import axiosClient from '@/api/axiosClient'

export function getRepair() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-opr').then((response) => {
            resolve(response.data)
        })
    })
}

export function getShippingLine() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-opr/get-opr').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getTypeRulesOpr() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/setting-opr/type-rules').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getRulesDetail(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.get(`/setting-opr/detail/${Id}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function addRepair(Payload) {
    return new Promise((resolve, reject) => {
        axiosClient.post('/setting-opr', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function updateRepair(payload,Id) {
    return new Promise((resolve, reject) => {
        axiosClient.put(`/setting-opr/${Id}`,payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function deleteRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/setting-opr/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}
