import {
    EditOutlined,
    PlusCircleOutlined,
    DeleteOutlined,
    SaveOutlined,
    QuestionCircleOutlined,
    SearchOutlined
} from '@ant-design/icons';
import classNames from "classnames/bind";
import styles from "./Tariff.module.scss";
import AddNewForm from './AddNew';
import Highlighter from 'react-highlight-words';
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm, Input  } from 'antd';
import { getTariff, addNewTariff, deleteTariff, updateTariff, getTariffGroup, addNewTariffExcel } from "./Service";

import { useEffect, useState, useCallback, useRef } from "react";
const { Content } = Layout;
const cx = classNames.bind(styles);
function TariffGroup() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [Tariff, setTariff] = useState([]);
    const [TariffGroup, setTariffGroup] = useState([]);
    const [ModalAddNew, setModalAddNew] = useState(false);
    const [ExcelStatus, setExcelStatus] = useState(false);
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
            render: (text, record, index) => index + 1, // index + 1 để bắt đầu từ 1
        },
        {
            title: 'COMP_ID',
            dataIndex: 'COMP_ID',
            key: 'COMP_ID',
            ellipsis: true,
            ...getColumnSearchProps('COMP_ID', 'COMP_ID'),
        },
        {
            title: 'LOC_ID',
            dataIndex: 'LOC_ID',
            key: 'ID',
            align: 'center',
            ellipsis: true,
        },

        {
            title: 'REP_ID',
            dataIndex: 'REP_ID',
            key: 'REP_ID',
            ellipsis: true,
            ...getColumnSearchProps('REP_ID', 'REP_ID'),
        },
        {
            title: 'Cac',
            dataIndex: 'Cac',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'WIDTH',
            dataIndex: 'WIDTH',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'QUANTITY',
            dataIndex: 'QUANTITY',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'UNIT',
            dataIndex: 'UNIT',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'HOURS',
            dataIndex: 'HOURS',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'USD',
            dataIndex: 'MATE_USD',
            key: 'ID',
            ellipsis: true,
        },
        {
            title: 'VND',
            dataIndex: 'MATE_VND',
            key: 'ID',
            ellipsis: true,
            render: (value) =>
                value !== null && value !== undefined
                    ? new Intl.NumberFormat('vi-VN').format(value)
                    : ''
        },
        {
            title: 'THU CƯỢC',
            dataIndex: 'PRICE',
            key: 'ID',
            ellipsis: true,
            render: (value) =>
                value !== null && value !== undefined
                    ? new Intl.NumberFormat('vi-VN').format(value)
                    : ''
        },
        // {
        //     title: 'Thời gian',
        //     dataIndex: 'CreateTime',
        //     key: 'ID',
        //     ellipsis: true,
        //     render: (text) => {
        //     const date = new Date(text);
        //     const formatted = date.toLocaleString('vi-VN', {
        //         year: 'numeric',
        //         month: '2-digit',
        //         day: '2-digit',
        //         hour: '2-digit',
        //         minute: '2-digit',
        //         second: '2-digit',
        //         hour12: false,
        //     });
        //     return formatted;
        // },
        // },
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
    const handleSubMitAddNew = useCallback(async (e, isUpload, value) => {
        const { CreateTime, ...payload } = e
        if (isUpload) {
            addNewTariffExcel(value).then((response) => {
                // setTariff(prev => [...prev, response.data.DataInsert])
                setModalAddNew(false)
            })
        }
        else {
            addNewTariff(payload).then((response) => {
                setTariff(prev => [...prev, response.data.DataInsert])
                setModalAddNew(false)
            })
        }
    }, [])
    const handleClickModalEdit = (Id) => {
        setModalAddNew(true)
        setIsModify({ Id })
    }
    const handleSubMiUpdate = useCallback(async (value, RowUpdate) => {
        const { CreateBy, CreateTime, ...payload } = value
        updateTariff(payload, RowUpdate.Id).then((response) => {
            setTariff(prev =>
                prev.map(cat => (cat.ID === RowUpdate.Id ? { ...cat, ...response.data.DataUpdate } : cat))
            );
        })
        setModalAddNew(false)
    }, [])
    const handleDeleteColum = (Id) => {
        deleteTariff(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newTarif = Tariff.filter((data) => data.ID !== Id)
                setTariff(newTarif)
            }
        })
    }
    useEffect(() => {
        getTariff().then((data) => {
            setTariff(data)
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
                    <span className={cx('Order_container_header-title')}>Biểu cước tiền cược</span>
                    <div className={cx('Order_container_header-filter')}>
                        <Button onClick={() => setModalAddNew(true)} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                        <Button style={ExcelStatus ? { display: 'block' } : { display: 'none' }} onClick={(e) => handleSubMitAddNew(e, true, Tariff)} color="green" variant="outlined" icon={<SaveOutlined />}>Lưu dữ liệu</Button>
                        <AddNewForm IsModify={IsModify} handleSubMitAddNew={handleSubMitAddNew} handleSubMiUpdate={handleSubMiUpdate} TariffGroup={TariffGroup} setExcelStatus={setExcelStatus} setTariff={setTariff} ModalAddNew={ModalAddNew} handleCloseModalAddNew={handleCloseModalAddNew} />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table bordered rowKey="ID" className='Header_table' columns={columns} dataSource={Tariff} pagination={true} />
                </div>
            </div>
        </Content>
    );
}

export default TariffGroup;