import { useState, useRef , useEffect } from "react";

import {
    RedoOutlined,
    EyeOutlined,
    DeleteOutlined,
    QuestionCircleOutlined,
    SearchOutlined 
} from '@ant-design/icons';
import ModelDetail from './Detail';
import classNames from "classnames/bind";
import Highlighter from 'react-highlight-words';
import styles from "./User.module.scss";
import { getContainerRepair, deleteContainerRepair, reloadContainerRepair } from "./Service";
import { Layout, theme, ConfigProvider, Table, Space, Button, Popconfirm, Tag, Input } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
function ProductComponent() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [Repair, setRepair] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState({ IsOpen: false, ID: null, CNTRNo: null, OprID: null, SurveyBy: null, SZTP: null, SurveyDate: null, RULES_OPR: null, ORDER_CODE: null, TOTAL: 0, Limit_opr: 0, Exchange_Rate: null });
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
            title: 'Mã phiếu',
            key: 'ID',
            dataIndex: 'ORDER_CODE',
            ellipsis: true,
        },
        {
            title: 'Số container',
            key: 'ID',
            dataIndex: 'CNTRNo',
            ellipsis: true,
            ...getColumnSearchProps('CNTRNo', 'số container'),
        },
        {
            title: 'Hãng tàu',
            key: 'ID',
            // align: 'center',
            dataIndex: 'OprID',
            ellipsis: true
        },
        {
            title: 'Kích cở',
            dataIndex: 'SZTP',
            key: 'ID',
            ellipsis: true
        },
        {
            title: 'Nhân viên giám định',
            dataIndex: 'SurveyBy',
            key: 'ID',
            ellipsis: true
        },
        {
            title: 'Thời gian giám định',
            dataIndex: 'SurveyDate',
            key: 'ID',
            ellipsis: true,
            render: (value) => {
                if (!value) return '';
                return value.replace("T", " ").replace("Z", "").split(".")[0];
            }
        },
        {
            title: 'Trạng thái',
            dataIndex: 'Status',
            // width: 250,
            align: 'center',
            filters: [
                {
                    text: 'Chờ giám định',
                    value: 'Chờ giám định',
                },
             {
                    text: 'Chờ thanh toán',
                    value: 'Chờ thanh toán',
                }, {
                    text: 'Đã thanh toán',
                    value: 'Đã thanh toán',
                }, {
                    text: 'Hoàn thành',
                    value: 'Hoàn thành',
                },
                ],
                filterMode: 'tree',
                filterSearch: true,
            onFilter: (value, record) => record.Status.startsWith(value),
            key: 'ID',
            ellipsis: true,
            render: (value, record) => {
                return <Tag style={{ textAlign: 'center' }} color={record.Tag}>{value}</Tag>;
            }
        },
        {
            title: 'Thao tác',
            key: 'ID',
            align: 'center',
            ellipsis: true,
            render: (record) => (
                <Space>
                    {record.IdStatus >= 1 ? (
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
                            <Button onClick={() => setIsModalOpen({ Id: record.ID, IsOpen: true, CNTRNo: record.CNTRNo, OprID: record.OprID, SurveyBy: record.SurveyBy, SZTP: record.SZTP, SurveyDate: record.SurveyDate, ORDER_CODE: record.ORDER_CODE, RULES_OPR: record.RULES_OPR, TOTAL: record.Total, Limit_opr: record.Limit_opr, Exchange_Rate: record.Exchange_Rate})} style={{ border: 'none' }} icon={<EyeOutlined />} />
                        </ConfigProvider>
                    ) : null}
                    {record.IdStatus <= 1 ? (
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
                    ) : null}

                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#e3e9ff',
                                    defaultColor: '#566394',
                                    defaultHoverBg: '#031a9a',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Button onClick={() => handleClickReload(record.ROWGUID)} style={{ border: 'none' }} icon={<RedoOutlined />} />
                    </ConfigProvider>
                </Space>
            ),
        },
    ];
    const handleClickDelete = (Id) => {
        deleteContainerRepair(Id).then((response) => {
            if (response.message.Status === 'success') {
                const newRepair = Repair.filter((data) => data.ROWGUID !== Id)
                setRepair(newRepair)
            }
        })
    }
    const handleClickReload = (Id) => {
        reloadContainerRepair(Id).then((response) => {
            setRepair((prev) =>
                prev.map((item) =>
                    item.ROWGUID === Id ? response.data[0] : item
                )
            );
        })
    }
    const handleClickEditProduct = (Id) => {
        // setModalAddNew(true)
        // setIsModify({ Id })
    }
    useEffect(() => {
        getContainerRepair().then((data) => {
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
                    <span className={cx('Order_container_header-title')}>Danh sách container hư hỏng</span>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="ID" className='Header_table' columns={columns} dataSource={Repair} pagination={true}  scroll={{ x: true }}/>
                </div>
            </div>
            <ModelDetail cx={cx} isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
        </Content>
    );
}

export default ProductComponent;