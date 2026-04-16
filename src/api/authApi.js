import axios from "axios";
import Swal from 'sweetalert2'
import { Cookies } from 'react-cookie'

export const authApi = {
    login: async ({ UserName, Password }) => {
        const cookie = new Cookies()
        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/authentication/login`, {
                UserName,
                Password,
            });
            cookie.set("accessToken", response.data.data.Token, {
                path: "/",
                maxAge: 60 * 60 * 24, // 1 day
                secure: false, //http
                // secure: true, //https
                sameSite: "lax",
            });
            cookie.set("refreshToken", response.data.data.RefreshToken, {
                path: "/",
                maxAge: 60 * 60 * 24 * 3, // 1 day
                secure: false, //http
                // secure: true, //https
            });
            //Lưu Menu SideBar vào localStorage
            localStorage.setItem('FullName', JSON.stringify(response.data.data.FullName));
            window.location.reload();
        } catch (error) {
            switch (error.status) {
                case 404:
                    Swal.fire({
                        icon: "error",
                        title: "Tài khoản không tồn tại!",
                        text: "Vui lòng liên hệ quản trị viên",
                        footer: '<a href="#">Why do I have this issue?</a>'
                    });
                    break;

                case 401:
                    Swal.fire({
                        icon: "error",
                        title: "Oops...!",
                        text: "Sai tài khoản hoặc mật khẩu!",
                        footer: '<a href="#">Why do I have this issue?</a>'
                    });
                    break;

                default:
                    console.error("Lỗi không xác định:", error);
                    Swal.fire({
                        icon: "error",
                        title: "Lỗi máy chủ",
                        text: 'Vui lòng liên hệ quản trị viên !',
                    });
                    break;
            }
        }
    },

    logout: () => {
        const cookie = new Cookies()
        // Clear Data Client
        cookie.remove("accessToken", { path: "/" });
        localStorage.removeItem('FullName');
        window.location.reload();
    },
};
