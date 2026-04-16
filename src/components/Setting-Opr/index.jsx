import { useState, useCallback, useEffect, useRef } from "react";

import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    QuestionCircleOutlined,
    SearchOutlined,
    EyeOutlined
} from '@ant-design/icons';
import AddNewForm from './ModalForm';
import classNames from "classnames/bind";
import styles from "./User.module.scss";
import Highlighter from 'react-highlight-words';
import ModelDetail from './Detail';

import { getRepair, addRepair, updateRepair, deleteRepair, getShippingLine, getTypeRulesOpr } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm, Input } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function ProductComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [Repair, setRepair] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState({ IsOpen: false, ID: null });
    const [ShippingLine, setShippingLine] = useState([]);
    const [TypeRules, setTypeRules] = useState([]);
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
            title: 'Hãng tàu',
            key: 'OPR_ID',
            dataIndex: 'OPR_ID',
            align: 'center',
            ellipsis: true,
            ...getColumnSearchProps('OPR_ID', 'OPR_ID'),
        },
        {
            title: 'Thu lệch',
            align: 'center',
            dataIndex: 'Type',
            key: 'Name',
            ellipsis: true
        },
        {
            title: 'Thao tác',
            align: 'center',
            key: 'Id',
            ellipsis: true,
            render: (record) => (
                <Space>
                    {record.ID_TYPE === 3 ? (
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
                            <Button onClick={() => setIsModalOpen({ Id: record.ID, IsOpen: true })} style={{ border: 'none' }} icon={<EyeOutlined />} />
                        </ConfigProvider>
                    ) : null}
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
        addRepair(payload).then((response) => {
            setRepair(prev => [...prev, response.data.DataInsert])
            setModalAddNew(false)
        })
    }, [])
    const handleClickDelete = (Id) => {
        deleteRepair(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newRepair = Repair.filter((data) => data.ID !== Id)
                setRepair(newRepair)
            }
        })
    }
    const handleClickAdnewProduct = () => {
        setModalAddNew(true)
        setIsModify(null)
    }
    useEffect(() => {
        getRepair().then((data) => {
            setRepair(data.data)
        })
        getShippingLine().then((data) => {
            setShippingLine(data)
        })
        getTypeRulesOpr().then((data) => {
            setTypeRules(data)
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
                    <span className={cx('Order_container_header-title')}>Cấu hình thu lệch</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={handleClickAdnewProduct} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <AddNewForm TypeRules={TypeRules} ShippingLine={ShippingLine} ModalAddNew={ModalAddNew} IsModify={IsModify} handleCloseModalAddNew={handleCloseModalAddNew} handleSubMitAddNew={handleSubMitAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ID" className='Header_table' columns={columns} dataSource={Repair} pagination={true} />
                </div>
            </div>
            <ModelDetail cx={cx} isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
        </Content>
    );
}

export default ProductComponent;