import React, { useState, useCallback } from 'react';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DownOutlined,
    LogoutOutlined,
    BellOutlined
} from '@ant-design/icons';
import { Button, Layout, theme, Row, Space, Grid } from 'antd';
import { authApi } from '@/api/authApi';
const { Header } = Layout;
import Notify from './Notify';
import classNames from "classnames/bind";
import styles from "./Navbar.module.scss";
const { useBreakpoint } = Grid;
const cx = classNames.bind(styles);
function LayoutAdmin({ setSidbarWidth, resetSidebarTimeout }) {
    const screens = useBreakpoint();
    const [FullName, setFullName] = useState(localStorage.getItem('FullName') ? JSON.parse(localStorage.getItem('FullName')) : null)
    const {
        token: { colorBgContainer },
    } = theme.useToken();

    const handleClickShowSideBar = () => {
        setSidbarWidth(70)
        resetSidebarTimeout()
    }
    return (
        <Header className={cx('Dashboard_navbar')} style={{ background: colorBgContainer }}>
            <Row align='middle'>
                {!screens.md ? (
                    <img onClick={handleClickShowSideBar} className={cx('Navbar_Info_logo')} src='/logoITC1.png' />
                ) : (
                    <Button
                        icon={<MenuUnfoldOutlined />}
                        onClick={handleClickShowSideBar}
                        style={{
                            fontSize: '20px',
                            width: 50,
                            height: 50,
                            border: 'none'
                        }}
                    />
                )}
            </Row>
            <div className={cx('Navbar_Info')}>
                <Space>
                    <Notify />
                    <h5>Welcome,</h5>
                    <Space className={cx('Navbar_Info-user')}>
                        <h5>{FullName}</h5>
                        <DownOutlined />
                        <div className={cx('Modal_logout')} onClick={() => authApi.logout()}>
                            <LogoutOutlined />
                            <span>Đăng xuất</span>
                        </div>
                    </Space>
                </Space>
            </div>
        </Header>
    );
}

export default LayoutAdmin;