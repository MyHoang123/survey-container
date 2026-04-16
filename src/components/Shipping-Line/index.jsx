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
import { getShippingLine, updateShippingLine, deleteShippingLine, addNewShippingLine, getTariffGroup } from "./Service";

import { useEffect } from "react";
import { useCallback } from "react";
const { Content } = Layout;
const cx = classNames.bind(styles);
function ShippingLine() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [ShippingLine, setShippingLine] = useState([]);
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
            title: 'Mã hãng',
            dataIndex: 'OprID',
            key: 'ROWGUID',
            ellipsis: true,
        },
        {
            title: 'Tên hãng tàu',
            dataIndex: 'Name',
            key: 'ROWGUID',
            align: 'center',
            ellipsis: true,
        },
        {
            title: 'Nhóm biểu cước',
            dataIndex: 'IdTariffGroup',
            key: 'ROWGUID',
            align: 'center',
            ellipsis: true,
            render: (value) => {
                const group = TariffGroup.find(x => x.ID === value);
                return group ? group.Name : 'Đã xóa';
            },
        },
        {
            title: 'Thao tác',
            key: 'ROWGUID',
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
                        <Button onClick={() => handleClickModalEdit(record.ROWGUID)} style={{ border: 'none' }} icon={<EditOutlined />} />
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
                            onConfirm={() => handleDeleteColum(record.ROWGUID)}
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
        addNewShippingLine(payload).then((response) => {
            setShippingLine(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleClickModalEdit = (Id) => {
        setModalAddNew(true)
        setIsModify({ Id })
    }
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateShippingLine(payload, RowUpdate.Id).then((response) => {
            setShippingLine(prev =>
                prev.map(cat => (cat.ROWGUID === RowUpdate.Id ? { ...cat, ...response.data.DataUpdate } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleDeleteColum = (Id) => {
        deleteShippingLine(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newTariffGroup = ShippingLine.filter((data) => data.ROWGUID !== Id)
                setShippingLine(newTariffGroup)
            }
        })
    }
    useEffect(() => {
        getShippingLine().then((data) => {
            setShippingLine(data)
        })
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
                    <span className={cx('Order_container_header-title')}>Hàng tàu</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={() => setModalAddNew(true)} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm TariffGroup = {TariffGroup} handleSubMiUpdate={handleSubMiUpdate} IsModify={IsModify} handleSubMitAddNew={handleSubMitAddNew} ModalAddNew={ModalAddNew} handleCloseModalAddNew={handleCloseModalAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ROWGUID" className='Header_table' columns={columns} dataSource={ShippingLine} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default ShippingLine;