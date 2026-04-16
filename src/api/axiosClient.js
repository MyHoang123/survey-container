import axios from "axios";
import { Cookies } from 'react-cookie'
import { notification } from 'antd';
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Middleware (interceptor) trước khi gửi request
axiosClient.interceptors.request.use(
  (config) => {
    const cookie = new Cookies()
    const token = cookie.get('accessToken')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // // ✅ Chỉ kiểm tra khi POST
    // if (config.method === "post" || config.method === "put") {
    //   const data = config.data;
    //   const hasValue =
    //     data &&
    //     typeof data === "object" &&
    //     Object.values(data).some(v => v !== "" && v !== null && v !== undefined);
    //   if (!hasValue) {
    //     notification.error({
    //       message: "Không tìm thấy dữ liệu đầu vào",
    //       description: "Bạn phải nhập ít nhất 1 trường dữ liệu!"
    //     });
    //     return Promise.reject("Payload missing");
    //   }
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

// Middleware xử lý response
axiosClient.interceptors.response.use(
  (response) => {
    if (response.data.message.Content) {
      notification[`${response.data.message.Status}`]({
        message: `${response.data.message.Title}`,
        description: `${response.data.message.Content}`,
      });
    }
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      const originalRequest = error.config;
     return refreshToken().then((response) => {
        if(response.status === 200) {
          originalRequest.headers['Authorization'] = `Bearer ${response.data.data.Token}`;
          return axiosClient(originalRequest);
        }
      }).catch(err => console.log(err))
    }
    else {
      const Reply = error.response?.data?.message
      if (Reply) {
        notification[`${Reply.Status}`]({
          message: `${Reply.Title}`,
          description: `${Reply.Content}`,
        });
      }
    }
    return Promise.reject(error);
  }
);

function refreshToken() {
  return new Promise(async (resolve, reject) => {
    const cookie = new Cookies()
    try {
      const refreshResponse = await axiosClient.get(`/Authentication/refresh-token?token=${cookie.get('refreshToken')}`);
      if (refreshResponse.status === 200) {
        cookie.set("accessToken", refreshResponse.data.data.Token, {
          path: "/",
          maxAge: 60 * 60 * 24, // 1 day
          secure: false, //http
          // secure: true, //https
          sameSite: "lax",
        });
        cookie.set("refreshToken", refreshResponse.data.data.RefreshToken, {
          path: "/",
          maxAge: 60 * 60 * 24 * 7, // 1 day
          secure: false, //http
          // secure: true, //https
          sameSite: "lax",
        });
        resolve(refreshResponse)
      }
      else {
         throw new Error("Refresh token không hợp lệ"); 
      }
    } catch (error) {
        cookie.remove("accessToken", { path: "/" });
        cookie.remove("refreshToken", { path: "/" });
        localStorage.removeItem('FullName');
        window.location.reload();
      reject(error)
    }
  })

}

export default axiosClient;
