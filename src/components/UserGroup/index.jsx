import { useState, useCallback, useEffect } from "react";

import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    QuestionCircleOutlined
} from '@ant-design/icons';
import AddNewForm from './ModalForm';
import AccessRight from './AccessRight';
import classNames from "classnames/bind";
import styles from "./UserGroup.module.scss";
import { getUserGroup, addNewUserGroup, updateUserGroup, deleteUserGroup, getAccessRight } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function ProductComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [UserGroup, setUserGroup] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [IsModify, setIsModify] = useState(null);
    const [AccessRights, setAccessRights] = useState([]);
    const columns = [
        {
            title: 'STT',
            width: 60,
            render: (text, record, index) => index + 1, // index + 1 để bắt đầu từ 1
        },
        {
            title: 'Tên nhóm',
            dataIndex: 'GroupName',
            key: 'Id',
            ellipsis: true,
        },
        {
            title: 'Mô tả',
            dataIndex: 'Description',
            key: 'Id',
            ellipsis: true
        },
        {
            title: 'Thao tác',
            key: 'Id',
            align: 'left',
            ellipsis: true,
            render: (record) => (
                <Space>
                    {record.ID === 1 ? null : (
                        <>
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
                            {/* Ko phân quyền cho tk admin */}
                            <Button color="cyan" variant="outlined" onClick={() => handleClickAccessRight(record.ID)}>Phân quyền</Button>
                        </>
                    )}
                </Space>

            ),
        },
    ];
    const handleCloseModalAddNew = useCallback(() => {
        setModalAddNew(false)
    }, [])
    const handleSubMitAddNew = useCallback(async (value) => {
        const { CreateBy, CreateTime, ...payload } = value
        addNewUserGroup(payload).then((response) => {
            setUserGroup(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateUserGroup(payload, RowUpdate.Id).then((response) => {
            setUserGroup(prev =>
                prev.map(cat => (cat.ID === RowUpdate.Id ? { ...cat, ...response.data } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleClickDelete = (Id) => {
        deleteUserGroup(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newUsrGroup = UserGroup.filter((data) => data.ID !== Id)
                setUserGroup(newUsrGroup)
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
    const handleClickAccessRight = (Id) => {
        getAccessRight(Id).then((response) => {
            setAccessRights(response.data)
        })
    }
    const handleClickRemoveAccessRight = useCallback(() => {
        setAccessRights([])
    }, [])
    useEffect(() => {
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
                    <span className={cx('Order_container_header-title')}>Danh sách nhóm người dùng</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={handleClickAdnewProduct} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm ModalAddNew={ModalAddNew} IsModify={IsModify} handleSubMiUpdate={handleSubMiUpdate} handleCloseModalAddNew={handleCloseModalAddNew} handleSubMitAddNew={handleSubMitAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ID" className='Header_table' columns={columns} dataSource={UserGroup} pagination={false} />
                </div>
            </div>
            <AccessRight AccessRights={AccessRights} handleClickRemoveAccessRight={handleClickRemoveAccessRight} />
        </Content>
    );
}

export default ProductComponent;