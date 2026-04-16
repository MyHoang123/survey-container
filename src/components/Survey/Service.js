import axiosSurvey from '@/api/axiosSurvey'

const ISO_CHAR_VALUES = {
  A: 10, B: 12, C: 13, D: 14, E: 15, F: 16, G: 17, H: 18,
  I: 19, J: 20, K: 21, L: 23, M: 24, N: 25, O: 26, P: 27,
  Q: 28, R: 29, S: 30, T: 31, U: 32, V: 34, W: 35, X: 36,
  Y: 37, Z: 38
};

export function getShippingLine() {
    return new Promise((resolve, reject) => {
        axiosSurvey.get('/survey/shipping-line').then((response) => {
            resolve(response.data.data)
        })
    })
}


export function getExchangeRate() {
    return new Promise((resolve, reject) => {
        axiosSurvey.get('/survey/exchange-rate').then((response) => {
            resolve(response.data.data)
        })
    })
}


export function getSZPT(OprID) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/iso-size/${OprID}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getStOpr(OprID) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/st-opr/${OprID}`).then((response) => {
            resolve(response.data.data)
        })
    })
} 

export function getRulesDetail(ID) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/rules-detail/${ID}`).then((response) => {
            resolve(response.data.data)
        })
    })
} 

export function deleteRepairDetail(ID) {
    return new Promise((resolve, reject) => {
        axiosSurvey.delete(`/survey/${ID}`).then((response) => {
            resolve(response.data.data)
        })
    })
} 

export function getComID() {
    return new Promise((resolve, reject) => {
        axiosSurvey.get('/survey/comp').then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getRepair(Id) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/repair/${Id}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getRepairDetail(Id) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/repair-detail/${Id}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function getTariffRepair(COMP,REP,Group) {
    return new Promise((resolve, reject) => {
        axiosSurvey.get(`/survey/tariff-repair/${COMP}/${REP}/${Group}`).then((response) => {
            resolve(response.data.data)
        })
    })
}

export function addNewContRepair(Payload) {
    return new Promise((resolve, reject) => {
        axiosSurvey.post('/survey/container-repair', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

export function addNewContRepairDetail(Payload) {
    return new Promise((resolve, reject) => {
        axiosSurvey.post('/survey/repair-detail', Payload).then((response) => {
            resolve(response.data)
        })
    })
}

// export function getTariffGroup() {
//     return new Promise((resolve, reject) => {
//         axiosSurvey.get('/tariff-group').then((response) => {
//             resolve(response.data.data)
//         })
//     })
// }


export function updateContRepair(Id, Payload) {
    return new Promise((resolve, reject) => {
        axiosSurvey.put(`/survey/${Id}`, Payload).then((response) => {
            resolve(response.data)
        })
    })
}

// export function deleteShippingLine(Id) {
//     return new Promise((resolve, reject) => {
//         axiosSurvey.delete(`/shipping-line/${Id}`).then((response) => {
//             resolve(response.data)
//         })
//     })
// }

export function isValidISO6346(cntr) {
 if (!/^[A-Z]{4}\d{7}$/.test(cntr)) return false;

  let sum = 0;

  for (let i = 0; i < 10; i++) {
    const char = cntr[i];
    const value = isNaN(char)
      ? ISO_CHAR_VALUES[char]
      : Number(char);

    sum += value * Math.pow(2, i);
  }

  const checkDigit = sum % 11 % 10;

  return checkDigit === Number(cntr[10]);
}

export const resizeAndCompressImage = async (
  file,
  maxSize = 1000,
  quality = 0.7
) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        let width = img.width;
        let height = img.height;
        const aspectRatio = width / height;

        if (width > height && width > maxSize) {
          width = maxSize;
          height = Math.round(width / aspectRatio);
        } else if (height > maxSize) {
          height = maxSize;
          width = Math.round(height * aspectRatio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // 🔥 TRẢ BASE64 LUÔN
        const base64 = canvas.toDataURL("image/jpeg", quality);

        resolve(base64);
      };

      img.onerror = reject;
      img.src = event.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};