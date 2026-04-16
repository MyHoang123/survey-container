import { useState, useCallback, useEffect, useRef } from "react";

import {
    PlusCircleOutlined,
    EditOutlined 
} from '@ant-design/icons';
import AddNewForm from './ModalForm';
import classNames from "classnames/bind";
import styles from "./User.module.scss";

import { getExchangeRate, updateExchangeRate, } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm, Input } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function RepairComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [Repair, setRepair] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [IsModify, setIsModify] = useState(null);
  const handleCloseModalAddNew = useCallback(() => {
        setModalAddNew(false)
    }, [])
    const columns = [

        {
            title: 'USD',
            key: 'USD',
            dataIndex: 'USD',
            ellipsis: true,
            align: 'center'
        },
        {
            title: 'VND',
            dataIndex: 'VND',
            key: 'VND',
            align: 'center',
            ellipsis: true
        },
        {
            title: 'Thao tác',
            key: 'Id',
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
                        <Button onClick={() => handleClickEditProduct(record.ROWGUID)} style={{ border: 'none' }} icon={<EditOutlined />} />
                    </ConfigProvider>
                </Space>
            ),
        },
    ];

    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateExchangeRate(payload, RowUpdate.Id).then((response) => {
            setRepair(prev =>
                prev.map(cat => (cat.ROWGUID === RowUpdate.Id ? { ...cat, ...response.data } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleClickEditProduct = (Id) => {
        setModalAddNew(true)
        setIsModify({ Id })
    }
    useEffect(() => {
        getExchangeRate().then((data) => {
            setRepair(data.data)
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
                    <span className={cx('Order_container_header-title')}>Phương án sửa chữa</span>
                    <div className={cx('Order_container_header-filter')}>
                        <AddNewForm ModalAddNew={ModalAddNew} IsModify={IsModify} handleSubMiUpdate={handleSubMiUpdate} handleCloseModalAddNew={handleCloseModalAddNew}/>
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ROWGUID" className='Header_table' columns={columns} dataSource={Repair} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default RepairComponent;