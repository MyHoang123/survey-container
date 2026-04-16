import React, { Fragment, memo, useEffect, useState, useMemo, useRef } from 'react';
import { PrinterOutlined, DownloadOutlined } from '@ant-design/icons';
import { Modal, Table, Button, Image } from 'antd';
import { getRulesDetail } from './Service'
import { render } from '@react-pdf/renderer';
const App = ({ isModalOpen, setIsModalOpen, cx }) => {
    const [content, setContent] = useState([])

    const columns = [
        {
            title: 'STT',
            key: 'ID',
            width: 70,
            render: (_, __, index) => index + 1
        },
        {
            title: 'Giới hạn thu 20',
            key: 'LimitSz20',
            width: 100,
            dataIndex: 'LimitSz20',
            ellipsis: true
        },
        {
            title: 'Giới hạn thu 40',
            key: 'LimitSz40',
            width: 120,
            dataIndex: 'LimitSz40',
            ellipsis: true
        },
        {
            title: 'Loại thu 20',
            key: 'TypeSz20',
            width: 120,
            dataIndex: 'TypeSz20',
            ellipsis: true,
            render: (value) => {
                if (value) {
                    return <span>Thu toàn bộ</span>
                }
                else {
                    return <span>Thu phần dư</span>
                }
            }
        },
        {
            title: 'Loại thu 40',
            key: 'TypeSz40',
            width: 120,
            dataIndex: 'TypeSz40',
            ellipsis: true,
            render: (value) => {
                if (value) {
                    return <span>Thu toàn bộ</span>
                }
                else {
                    return <span>Thu phần dư</span>
                }
            }
        },
        {
            title: 'Nhỏ nhất 20',
            key: 'MinSz20',
            width: 120,
            dataIndex: 'MinSz20',
            ellipsis: true
        },
        {
            title: 'Nhỏ nhất 40',
            key: 'MinSz20',
            width: 120,
            dataIndex: 'MinSz20',
            ellipsis: true
        },
    ]

    const handleCancel = () => {
        setIsModalOpen({ IsOpen: false, Id: null });
        setContent([])
    };

    useEffect(() => {
        if (isModalOpen.Id) {
            getRulesDetail(isModalOpen.Id).then((data) => {
                setContent(data)
            })
        }
        return () => {
            setContent([])
        }
    }, [isModalOpen])
    return (
        <Modal
            title="Giới hạn thu theo size"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen.IsOpen}
            width={1100}
            onCancel={handleCancel}
            centered
        >
            <Table rowKey="ID" className={'Header_table'} columns={columns} dataSource={content} pagination={false} style={{ marginBottom: '10px' }} />
        </Modal>
    );
};
export default memo(App);