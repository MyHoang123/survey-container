import axiosClient from '@/api/axiosClient'
import JSZip from "jszip";
import { saveAs } from "file-saver";
export function getContainerRepair() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/container-repair').then((response) => {
            resolve(response.data)
        })
    })
}

export function getExchangeRate() {
    return new Promise((resolve, reject) => {
        axiosClient.get('/exchange-rate').then((response) => {
            resolve(response.data)
        })
    })
}

export function getRulesOprDetail(OprID) {
    return new Promise((resolve, reject) => {
        axiosClient.get(`/container-repair/rules-opr/${OprID}`).then((response) => {
            resolve(response.data)
        })
    })
}

export function reloadContainerRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.get(`/container-repair/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}

export function getContainerRepairDetail(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.get(`/container-repair/detail/${Id}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function deleteContainerRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosClient.delete(`/container-repair/${Id}`).then((response) => {
            resolve(response.data)
        })
    })
}


export const downloadImagesByContainer = async (CNTRNo, content, images) => {
    const zip = new JSZip();
    const containerFolder = zip.folder(CNTRNo);
    try {
        for (const item of content) {
            const compFolder = containerFolder.folder(item.COMP_ID || "Unknown");

            if (!item.Image) continue;

            for (const img of item.Image) {
                const url = `${import.meta.env.VITE_API_URL}/public/${img.PATH}`;

                const response = await fetch(url);
                const blob = await response.blob();
                const fileName = img.PATH.split('/').pop();   
                compFolder.file(`${fileName}`, blob);
            }
        }
        if (images && images.length > 0) {
            const cntrFolder = containerFolder.folder("CNTR");

            for (const img of images) {
                const url = `${import.meta.env.VITE_API_URL}/public/${img.PATH}`;

                const response = await fetch(url);
                const blob = await response.blob();
                const fileName = img.PATH.split('/').pop();
                console.log(fileName)
                cntrFolder.file(`${fileName}`, blob);
            }
        }
        const zipBlob = await zip.generateAsync({ type: "blob" });
        saveAs(zipBlob, `${CNTRNo}.zip`);
    } catch (err) {
        console.error("Download error:", err);
    }
};