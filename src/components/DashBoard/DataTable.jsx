import { useState, memo, useRef } from "react";
import {
    FileExcelOutlined,
    EyeOutlined,
    SearchOutlined,
    LoadingOutlined
} from '@ant-design/icons';
import classNames from "classnames/bind";
import ModalTimeline from './Timeline'
import styles from "./Dashboard.module.scss";
import dayjs from 'dayjs';
import { exportExcel } from './Sevice'

import { DatePicker, Layout, Tooltip, theme, ConfigProvider, Tag, Table, Space, Button, Input } from 'antd';
const { RangePicker } = DatePicker;
const { Header, Sider, Content } = Layout;
const cx = classNames.bind(styles);

function DataTable({ Data, setDate, Date }) {
    const now = dayjs().second(0);
    const oneMonthAgo = dayjs().subtract(1, 'month').second(0);
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const [isModalOpen, setIsModalOpen] = useState({ IsOpen: false, Book: null, Id: null });
    const [searchText, setSearchText] = useState('');
    const [loadExportExcel, setLoadExportExcel] = useState(false);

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
    const handleExportExcel = () => {
        if (Data.length > 0) {
            setLoadExportExcel(true)
            const formDate = Date.length > 0 ? dayjs(Date[0], "YYYY-MM-DD HH:mm").second(0) : oneMonthAgo
            const toDate = Date.length > 0 ? dayjs(Date[1], "YYYY-MM-DD HH:mm").second(0) : now
            exportExcel(Data, formDate, toDate).then(() => {
                setLoadExportExcel(false)
            }).catch((err) => {
                console.log(err)
                setLoadExportExcel(false)
            })
        }
    }
    const columns = [
        {
            title: 'STT',
            key: 'ID',
            width: 70,
            render: (_, __, index) => index + 1
        },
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
            title: 'Nhân viên',
            dataIndex: 'SurveyBy',
            key: 'ID',
            ellipsis: true
        },
        {
            title: 'Thời gian',
            dataIndex: 'SurveyDate',
            key: 'ID',
            ellipsis: true,
            render: (value) => {
                if (!value) return '';
                return new Date(value).toLocaleString('vi-VN');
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
            title: 'Thu ngân',
            dataIndex: 'cashier_id',
            key: 'ID',
            ellipsis: true,
            render: (value) => {
                if (!value) return '';
                return new Date(value).toLocaleString('vi-VN');
            }
        },
        {
            title: 'Tiền nhận',
            dataIndex: 'PAID',
            key: 'ID',
            ellipsis: true,
            render: (value) => {
                if (!value) return '';
                return new Date(value).toLocaleString('vi-VN');
            }
        },
        {
            title: 'Tiền hoàn',
            dataIndex: 'Refund',
            key: 'ID',
            ellipsis: true,
            render: (value) => {
                if (!value) return '';
                return new Date(value).toLocaleString('vi-VN');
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
                            <Button onClick={() => setIsModalOpen({ Id: record.ID, IsOpen: true, CNTRNo: record.CNTRNo, OprID: record.OprID, SurveyBy: record.SurveyBy, SZTP: record.SZTP, SurveyDate: record.SurveyDate, ORDER_CODE: record.ORDER_CODE, RULES_OPR: record.RULES_OPR, TOTAL: record.Total })} style={{ border: 'none' }} icon={<EyeOutlined />} />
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

    return (
        <Content
            style={{
                borderRadius: borderRadiusLG,
            }}
        >
            <div className={cx('Dashboard_container')}>
                <div className={cx('Dashboard_container_header')}>
                    <span className={cx('Dashboard_container_header-title')}>Giao dịch gần đây</span>
                    <div className={cx('Dashboard_container_header-filter')}>
                        <RangePicker
                            style={{ backgroundColor: '#f1f3f4', color: '#000' }}
                            defaultValue={[oneMonthAgo, now]}
                            showTime={{ format: 'HH:mm' }}
                            format="YYYY-MM-DD HH:mm"
                            onChange={(value, dateString) => {
                                setDate(dateString)
                            }}
                        />
                        <Tooltip title="Xuất excel">
                            <Button color="primary" onClick={handleExportExcel} icon={loadExportExcel ? <LoadingOutlined /> : <FileExcelOutlined />} variant="outlined" style={{ backgroundColor: '#217346', borderColor: '#217346', color: '#fff' }}>
                            </Button>
                        </Tooltip>
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="id" className='Header_table' columns={columns} dataSource={Data} scroll={{ x: 'max-content' }} />
                </div>
                <div className={cx('Order_container_page')}>
                    <ConfigProvider
                        theme={{
                            components: {
                                Pagination: {
                                    colorBgContainer: '#fff',         // màu nền của nút
                                    colorPrimary: '#eb3c4e',          // màu chính (active)
                                    borderRadius: 6,                  // bo góc cho các nút
                                    colorPrimaryHover: '#eb3c4e',     // màu hover active
                                },
                            },
                        }}
                    >
                    </ConfigProvider>
                </div>
            </div>
            {/* TimeLine */}
            <ModalTimeline isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
        </Content>
    );
}

export default memo(DataTable);