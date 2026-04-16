import { useState } from "react";
import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    QuestionCircleOutlined,
} from '@ant-design/icons';
import classNames from "classnames/bind";
import styles from "./Tariff-Group.module.scss";
import AddNewForm from './AddNew';
import { Layout, theme, ConfigProvider, Popconfirm, Table, Space, Button } from 'antd';
import { getTariffGroup, addNewTariffGroup, deleteTariffGroup, updateTariffGroup } from "./Service";

import { useEffect } from "react";
import { useCallback } from "react";
const { Content } = Layout;
const cx = classNames.bind(styles);
function TariffGroup() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [TariffGroup, setTariffGroup] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [IsModify, setIsModify] = useState(null);
    const columns = [
        {
            title: 'STT',
            width: 60,
            render: (text, record, index) => index + 1, // index + 1 để bắt đầu từ 1
        },
        {
            title: 'Tên nhóm',
            dataIndex: 'Name',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'Loại tiền',
            dataIndex: 'CURRENCY_ID',
            key: 'ID',
            align: 'center',
            ellipsis: true,
        },
        {
            title: 'Thao tác',
            key: 'ID',
            ellipsis: true,
            render: (record) => (
                <Space>
                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#e6f8f4',
                                    defaultColor: '#569486',
                                    defaultHoverBg: '#039a89',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Button onClick={() => handleClickModalEdit(record.ID)} style={{ border: 'none' }} icon={<EditOutlined />} />
                    </ConfigProvider>
                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#fceced',
                                    defaultColor: '#ae5f6c',
                                    defaultHoverBg: '#e83c4a',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Popconfirm
                            title="Delete the task"
                            description="Are you sure to delete this task?"
                            onConfirm={() => handleDeleteColum(record.ID)}
                            icon={<QuestionCircleOutlined style={{ color: 'red' }} />}
                        >
                            <Button style={{ border: 'none' }} icon={<DeleteOutlined />} />
                        </Popconfirm>

                    </ConfigProvider>
                </Space>
            ),
        },
    ];
    const handleCloseModalAddNew = useCallback(() => {
        setModalAddNew(false)
        setIsModify(null)
    }, [])
    const handleSubMitAddNew = useCallback(async (value) => {
        const { CreateBy, CreateTime, ...payload } = value
        addNewTariffGroup(payload).then((response) => {
            setTariffGroup(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleClickModalEdit = (Id) => {
        setModalAddNew(true)
        setIsModify({ Id })
    }
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateTariffGroup(payload, RowUpdate.Id).then((response) => {
            setTariffGroup(prev =>
                prev.map(cat => (cat.ID === RowUpdate.Id ? { ...cat, ...response.data.DataUpdate } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleDeleteColum = (Id) => {
        deleteTariffGroup(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newTariffGroup = TariffGroup.filter((data) => data.ID !== Id)
                setTariffGroup(newTariffGroup)
            }
        })
    }
    useEffect(() => {
        getTariffGroup().then((data) => {
            setTariffGroup(data)
        })
    }, [])
    return (
        <Content
            style={{
                margin: '28px',
                borderRadius: borderRadiusLG,
            }}
        >
            <div className={cx('Order_container')}>
                <div className={cx('Order_container_header')}>
                    <span className={cx('Order_container_header-title')}>Nhóm biểu cước</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={() => setModalAddNew(true)} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm handleSubMiUpdate={handleSubMiUpdate} IsModify={IsModify} handleSubMitAddNew={handleSubMitAddNew} ModalAddNew={ModalAddNew} handleCloseModalAddNew={handleCloseModalAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ID" className='Header_table' columns={columns} dataSource={TariffGroup} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default TariffGroup;