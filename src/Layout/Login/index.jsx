import React, { useRef, useState } from 'react';
import {
    UserOutlined,
    LockOutlined,
} from '@ant-design/icons';
import { Input } from 'antd';
import InstallPWAButton from '../DowloadApp'
import { authApi } from '@/api/authApi.js';

import classNames from "classnames/bind";
import styles from "./Login.module.scss";
const cx = classNames.bind(styles);
function LayoutLogin() {
    const UserName = useRef();
    const Pass = useRef();
    const handleClickLogin = (e) => {
        e.preventDefault()
        const Account = {
            UserName: UserName.current.input.value,
            Password: Pass.current.input.value
        }
        authApi.login(Account)
    }
    return (
        <div className={cx('Login_container')}>
            <div className={cx('Modal_login')}>
                <div className={cx('Login_content')}>
                    <form className={cx('Modal_login_container')} onSubmit={handleClickLogin}>
                        <div className={cx('Modal_login_container--logo')}>
                            <img src="/logoITC1.png" alt="" />
                        </div>
                        <div className={cx('Modal_login_container--title')}>
                            <h4>SP ITC</h4>
                            <h3>E-Tariff</h3>
                        </div>
                        <div className={cx('Modal_login_input_list')}>
                            <Input ref={UserName} size="large" placeholder="Tên đăng nhập" prefix={<UserOutlined />} required=" " />
                            <Input.Password ref={Pass} size="large" placeholder="Mật khẩu" prefix={<LockOutlined />} required=" " />
                            <div className={cx('Modal_login_help')}>
                                <span onClick={() => alert('Vui lòng liên hệ quản trị viên để cấp lại mật khẩu !')}>Quên mật khẩu </span>
                            </div>
                            <button type='submit' >Đăng nhập</button>
                        </div>
                    </form>
                </div>
            </div>
            <InstallPWAButton />
        </div>
    );
}

export default LayoutLogin;