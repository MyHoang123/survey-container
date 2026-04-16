import { useState, useCallback, useEffect } from "react";

import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    QuestionCircleOutlined
} from '@ant-design/icons';
import AddNewForm from './ModalForm';
import classNames from "classnames/bind";
import styles from "./User.module.scss";

import { getUser, getUserGroup, addNewUser, updateUser, deleteUser } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function ProductComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [User, setUser] = useState([]);
    const [UserGroup, setUserGroup] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [IsModify, setIsModify] = useState(null);
    const columns = [
        {
            title: 'STT',
            width: 60,
            render: (text, record, index) => index + 1,
        },
        {
            title: 'Họ và tên',
            key: 'Id',
            dataIndex: 'FullName',
            ellipsis: true
        },
        {
            title: 'Tên tài khoản',
            dataIndex: 'UserName',
            key: 'Id',
            ellipsis: true
        },
        {
            title: 'Nhóm',
            dataIndex: 'IdGroup',
            key: 'Id',
            ellipsis: true,
            render: (value) => {
                const group = UserGroup.find(x => x.ID === value);
                return group ? group.GroupName : 'Đã xóa';
            },
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'Phone',
            key: 'Id',
            ellipsis: true,
        },
        {
            title: 'Email',
            dataIndex: 'Email',
            key: 'Id',
            ellipsis: true,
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
                        <Button onClick={() => handleClickEditProduct(record.ID)} style={{ border: 'none' }} icon={<EditOutlined />} />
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
                            onConfirm={() => handleClickDelete(record.ID)}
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
    }, [])
    const handleSubMitAddNew = useCallback(async (value) => {
        const { CreateBy, CreateTime, ...payload } = value
        addNewUser(payload).then((response) => {
            setUser(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateUser(payload, RowUpdate.Id).then((response) => {
            setUser(prev =>
                prev.map(cat => (cat.ID === RowUpdate.Id ? { ...cat, ...response.data } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleClickDelete = (Id) => {
        deleteUser(Id).then((response) => {
            if(response.message.Status === 'success') {
                const newUser = User.filter((data) => data.ID !== Id)
                setUser(newUser)
            }
        })
    }
    const handleClickAdnewProduct = () => {
        setModalAddNew(true)
        setIsModify(null)
    }
    const handleClickEditProduct = (Id) => {
        setModalAddNew(true)
        setIsModify({ Id })
    }
    useEffect(() => {
        getUser().then((data) => {
            setUser(data.data)
        })
        getUserGroup().then((data) => {
            setUserGroup(data.data)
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
                    <span className={cx('Order_container_header-title')}>Danh sách người dùng</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={handleClickAdnewProduct} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm ModalAddNew={ModalAddNew} IsModify={IsModify} handleSubMiUpdate={handleSubMiUpdate} UserGroup={UserGroup} handleCloseModalAddNew={handleCloseModalAddNew} handleSubMitAddNew={handleSubMitAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ID" className='Header_table' columns={columns} dataSource={User} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default ProductComponent;