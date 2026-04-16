import React, { useEffect, useRef, useState } from 'react';

import { Dropdown, Badge, List } from 'antd';
import { BellOutlined } from '@ant-design/icons';
import classNames from "classnames/bind";
import styles from "./Navbar.module.scss";
const cx = classNames.bind(styles);
const Notify = () => {
    const [Content, setContent] = useState([])
    const ContentRef = useRef()
    const AmountRef = useRef()
    const menu = (
        <div className='notify-dropdown' style={{ width: 300, maxHeight: 400, overflowY: 'auto' }}>
            <div className="notify-header" style={{ padding: 10, fontWeight: 'bold', borderBottom: '1px solid #eee' }}>
                Thông báo
            </div>
            <List
                dataSource={[...Content].reverse()}
                renderItem={(item) => (
                    <List.Item className="notify-item" style={{ padding: '10px 15px', cursor: 'pointer', backgroundColor: item.status === 0 ? '#fff' : '#f3f3f3' }}>
                        <div>
                            <div className="title">Đã thanh toán: <b>{item.id}</b></div>
                            <div className="time" style={{ fontSize: 12, color: '#888' }}>{forMatchDate(item.time)}</div>
                        </div>
                    </List.Item>
                )}
            />
        </div>
    );
    const forMatchDate = (datetime) => {
        const now = new Date();
        const past = new Date(datetime);

        const diffMs = now - past;
        const diffMinutes = Math.floor(diffMs / 60000);

        if (diffMinutes < 1) return "Vừa xong";
        if (diffMinutes < 60) return diffMinutes + " phút trước";

        const diffHours = Math.floor(diffMinutes / 60);
        if (diffHours < 24) return diffHours + " giờ trước";

        const diffDays = Math.floor(diffHours / 24);
        return diffDays + " ngày trước";
    }
    const addNotification = (msg) => {
        let list = JSON.parse(localStorage.getItem("notifications")) || [];
        list.push({
            id: msg.id,
            time: msg.time,
            status: 0
        });

        if (list.length > 10) {
            list.shift();
        }
        localStorage.setItem("notifications", JSON.stringify(list));
        renderNotifications()
    }
    const renderNotifications = () => {
        const list = JSON.parse(localStorage.getItem("notifications")) || [];
        const Amount = list.filter(item => item.status === 0).length;
        setContent(list)
        if (Amount > 0) {
            AmountRef.current.innerText = Amount
            ContentRef.current.classList.add(cx('active'))
        }
        else {
            ContentRef.current.classList.remove(cx('active'))
        }
    }
    const handleClickSeenNoti = () => {
        let list = JSON.parse(localStorage.getItem("notifications")) || [];
        const allRead = list.every(item => item.status === 1);
        if (!allRead) {
            list = list.map(item => ({
                ...item,
                status: 1
            }));
            localStorage.setItem("notifications", JSON.stringify(list));
        }
    }
    useEffect(() => {
        renderNotifications()
        const ws = new WebSocket("ws://localhost:8080/wsSurvey");
        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            addNotification({
                id: data.Id,
                time: data.Time
            });
        };
        return () => {
            ws.close();
        };
    }, []);
    return (
        <Dropdown popupRender={() => menu} trigger={['click']} placement="bottomRight">
            <div onClick={handleClickSeenNoti} ref={ContentRef} className={cx('Notify_container')}>
                <BellOutlined style={{ fontSize: 20, cursor: 'pointer' }} />
                <span ref={AmountRef} className={cx('Notify_container_amount')}>3</span>
            </div>
        </Dropdown>
    );
};

export default Notify;