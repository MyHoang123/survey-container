import React, { useEffect, useState, useRef } from 'react';
import * as Icons from '@ant-design/icons';
import { useLocation } from "react-router-dom";

import { ConfigProvider, Layout, Menu, theme, Grid } from 'antd';
import { Link } from 'react-router-dom';
const { Sider } = Layout;
import axiosClient from '@/api/axiosClient'
import classNames from "classnames/bind";
import styles from "./SideBar.module.scss";
const cx = classNames.bind(styles);
const { useBreakpoint } = Grid;
function LayoutAdmin({ SideBarWidth, setSidbarWidth, resetSidebarTimeout }) {
    const location = useLocation();
    const screens = useBreakpoint();
    const [collapsed, setCollapsed] = useState(false);
    const [MenuAccess, setMenuAccess] = useState([])

    const {
        token: { colorBgContainer },
    } = theme.useToken();

    useEffect(() => {
        if (screens.xxl) {
            setCollapsed(false)
        }
        else {
            setCollapsed(true)
        }
    }, [screens])

    useEffect(() => {
        axiosClient.get('/authentication/getmenu').then((response) => {
            if (response.data.message.Status === 'success') {
                const rawMenu = response.data.data.Menu
                const mapped = rawMenu.map(item => {
                    const Icon = Icons[item.Icon];
                    return {
                        key: item.Path,
                        id: item.ROWGUID.toString(),
                        icon: <Icon />,
                        label: <Link to={item.Path}>{item.Name}</Link>,
                        parent: item.Parent,
                        children: []
                    };
                });
                const menuTree = [];
                const mapRef = {};
                mapped.forEach(item => mapRef[item.id] = item);
                mapped.forEach(item => {
                    if (!item.parent) {
                        menuTree.push(item);
                    } else {
                        const parentId = item.parent.toString();
                        mapRef[parentId].children.push(item);
                    }
                });
                const removeEmptyChildren = (items) => {
                    items.forEach(item => {
                        if (item.children && item.children.length > 0) {
                            removeEmptyChildren(item.children);
                        } else {
                            delete item.children;
                        }
                    });
                };
                removeEmptyChildren(menuTree);
                setMenuAccess(menuTree);
            }
        }).catch((err) => {
            console.log(err)
        })
    }, [])
    return (
        <ConfigProvider
            theme={{
                components: {
                    Menu: {
                        itemSelectedBg: '#c3c3f4',
                        itemSelectedColor: '#0400ff',
                        itemHoverBg: '#c3c3f4',
                        subMenuItemSelectedColor: '#0400ff',
                    },
                },
            }}
        >
            {!screens.md ? (
                <Sider width={300} trigger={null} collapsible collapsed={true} collapsedWidth={SideBarWidth} style={{ background: colorBgContainer }}>
                    <Menu
                        className={cx('Sidebar_list')}
                        mode="inline"
                        selectedKeys={[location.pathname]}
                        items={MenuAccess}
                        onClick={() => {
                            setSidbarWidth(70);   // mở sidebar
                            resetSidebarTimeout(); // reset timer
                        }}
                    />
                </Sider>
            ) : (
                <Sider width={300} trigger={null} collapsible collapsed={collapsed} collapsedWidth={70} style={{ background: colorBgContainer }}>
                    <div className={cx('Dashboard_logo')}>
                        <div className={cx('Dashboard_logo_container')}>
                            <img src='/logoITC1.png' />
                            {screens.xxl && (<span style={{ color: '#285fc3' }}>SP-ITC</span>)}
                        </div>
                    </div>
                    <Menu
                        className={cx('Sidebar_list')}
                        mode="inline"
                        selectedKeys={[location.pathname]}
                        items={MenuAccess}
                    />
                </Sider>
            )}
        </ConfigProvider>
    );
}

export default LayoutAdmin;