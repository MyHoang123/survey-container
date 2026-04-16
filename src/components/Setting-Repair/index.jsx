import { useState, useCallback, useEffect, useRef } from "react";

import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    QuestionCircleOutlined,
    SearchOutlined
} from '@ant-design/icons';
import AddNewForm from './ModalForm';
import classNames from "classnames/bind";
import styles from "./User.module.scss";
import Highlighter from 'react-highlight-words';

import { getRepair, addRepair, updateRepair, deleteRepair, getComID, getRepID } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm, Input } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function ProductComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [Repair, setRepair] = useState([]);
    const [CompID, setCompID] = useState([]);
    const [RepID, setRepID] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [IsModify, setIsModify] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const searchInput = useRef(null);

    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm();
        const rawValue = selectedKeys[0] || '';
        const cleanedValue = rawValue.replace(/[\/\\]/g, '');

        setSearchText(cleanedValue);
        setSearchedColumn(dataIndex);
    };
    const handleReset = clearFilters => {
        clearFilters();
        setSearchText('');
    };
    const getColumnSearchProps = (dataIndex, Title) => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={e => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search ${Title}`}
                    value={selectedKeys[0]}
                    onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button
                        type="primary"
                        onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Search
                    </Button>
                    <Button
                        onClick={() => clearFilters && handleReset(clearFilters)}
                        size="small"
                        style={{ width: 90 }}
                    >
                        Reset
                    </Button>
                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            close();
                        }}
                    >
                        close
                    </Button>
                </Space>
            </div>
        ),
        filterIcon: filtered => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
        onFilter: (value, record) =>
            record[dataIndex]?.toString().replace(/[\/\\]/g, '').toLowerCase().includes(value.replace(/[\/\\]/g, '').toLowerCase()),
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.select(), 100);
                }
            },
        },
        render: text =>
            searchedColumn === dataIndex ? (
                <Highlighter
                    highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={text ? text.toString() : ''}
                />
            ) : (
                text
            ),
    });
    const columns = [
        {
            title: 'STT',
            width: 60,
            render: (text, record, index) => index + 1,
        },
        {
            title: 'Bộ phận hư hỏng',
            key: 'COMP_ID',
            dataIndex: 'COMP_ID',
            ellipsis: true,
            ...getColumnSearchProps('COMP_ID', 'COMP_ID'),
        },
        {
            title: 'Mã sửa chữa',
            key: 'REP_ID',
            dataIndex: 'REP_ID',
            ellipsis: true,
            ...getColumnSearchProps('REP_ID', 'REP_ID'),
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
                            onConfirm={() => handleClickDelete(record.ROWGUID)}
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
        addRepair(payload).then((response) => {
            setRepair(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateRepair(payload, RowUpdate.Id).then((response) => {
            setRepair(prev =>
                prev.map(cat => (cat.ROWGUID === RowUpdate.Id ? { ...cat, ...response.data } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleClickDelete = (Id) => {
        deleteRepair(Id).then((response) => {
            if(response.message.Status === 'success') {
                const newRepair = Repair.filter((data) => data.ROWGUID !== Id)
                setRepair(newRepair)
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
        getRepair().then((data) => {
            setRepair(data.data)
        })
        getComID().then((data) => {
            setCompID(data.data)
        })
        getRepID().then((data) => {
            setRepID(data.data)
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
                        <Button onClick={handleClickAdnewProduct} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm CompID = {CompID} RepID = {RepID} ModalAddNew={ModalAddNew} IsModify={IsModify} handleSubMiUpdate={handleSubMiUpdate} handleCloseModalAddNew={handleCloseModalAddNew} handleSubMitAddNew={handleSubMitAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ROWGUID" className='Header_table' columns={columns} dataSource={Repair} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default ProductComponent;