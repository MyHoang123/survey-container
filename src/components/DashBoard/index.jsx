import { Fragment, useEffect, useRef, useState } from 'react';
import {
    AppstoreOutlined,
    FallOutlined,
    BookOutlined,
    DollarOutlined,
    RiseOutlined,
} from '@ant-design/icons';

import { getStatistic } from './Sevice'
import { Space, Layout, Select, theme, Row, Col, Statistic } from 'antd';
import DataTable from './DataTable';
const { Content } = Layout;
import { Chart } from 'chart.js/auto';
import CountUp from 'react-countup';
import Loader from './LoaderHome';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
const formatter = value => <CountUp end={value} separator="," />;
const formatterVnd = (value) => (
    <CountUp
        end={Number(value)}
        separator="."
        suffix=" ₫"
        duration={1.2}
    />
);
function DashBoardComponent() {
    const [Compare, setCompare] = useState({ OrderPaidPercent: 0, OrderRefundPercent: 0, TotalAmountPercent: 0, TotalRefund: 0 })
    const [TotalDay, setTotalDay] = useState({ OrderPaid: 0, Refunded: 0, TotalAmount: 0, TotalRefund: 0, Cancel: 0 })
    const [Data, setData] = useState([])
    const [Days, setDays] = useState([])

    const [RevenueYTD, setRevenueYTD] = useState([])
    const [Date, setDate] = useState([])
    const canvasLine = useRef()
    const LoaderData = useRef()
    const canvasPie = useRef()
    const {
        token: { borderRadiusLG },
    } = theme.useToken();

    useEffect(() => {
        let myCanvasLine
        let myCanvasDoughnut
        const labelsLine = RevenueYTD.map(item => item.date);
        const dataLine   = RevenueYTD.map(item => item.total);
        const context = canvasLine.current.getContext('2d');
        var gradient = context.createLinearGradient(212, 248, 243, 1);
        gradient.addColorStop(1, "rgba(109, 157, 236, 1)");
        gradient.addColorStop(0, "rgba(5, 100, 233, 0)");
        myCanvasLine = new Chart(canvasLine.current, {
            type: "line",
            data: {
                labels: labelsLine,
                datasets: [{
                    fill: true,
                    backgroundColor: gradient,
                    borderColor: '#0f04d6',
                    tension: 0.4,
                    data: dataLine,
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,

                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                },

                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        intersect: false
                    }
                },

                interaction: {
                    intersect: false
                },

                scales: {
                    x: {
                        grid: {
                            borderDash: [4, 4]
                        }
                    },
                    y: {
                        grid: {
                            borderDash: [4, 4]
                        }
                    }
                }
            }
        });
        myCanvasDoughnut = new Chart(canvasPie.current, {
            type: "doughnut",
            data: {
                labels: ["Thanh toán", "Hoàn trả", "Hủy"],
                datasets: [{
                    data: [TotalDay.OrderPaid, TotalDay.Refunded, TotalDay.Cancel],
                    backgroundColor: [
                        '#41ffa3ff',
                        '#0f04d6',
                        '#eb2d4b'
                    ],
                    borderWidth: 5
                }]
            },
            options: {
                responsive: false,
                maintainAspectRatio: false,
                legend: {
                    display: false
                },
                cutoutPercentage: 75
            }
        });
        return () => {
            myCanvasLine.destroy()
            myCanvasDoughnut.destroy()
        }
    }, [RevenueYTD])

    return (
        <Content
            style={{
                margin: '20px',
                borderRadius: borderRadiusLG,
                overflow: 'hidden'
            }}
        >
            {/* <Loader LoaderData={LoaderData} /> */}
            <Row gutter={{ xs: 8, sm: 16, md: 20, lg: 20 }}>
                <Col xs={24} sm={12} md={12} lg={12} xl={6}>
                    <div className={cx('Dashboard_header_item')}>
                        <Space className={cx('Dashboard_header_item-title')}>
                            <span>Tổng cộng</span>
                            <div className={cx('Dashboard_header_item-title--icon')}><AppstoreOutlined /></div>
                        </Space>
                        <Space className={cx('Dashboard_header_item-content')}>
                            <Statistic valueStyle={{ color: '#0f04d6', fontSize: '24px', fontWeight: '600' }} formatter={formatter} value={TotalDay.OrderPaid} ></Statistic>
                            <Statistic
                                value={Compare.OrderPaidPercent}
                                formatter={formatter}
                                precision={2}
                                valueStyle={{ color: Compare.OrderPaidPercent < 0 ? '#cf1322' : '#3f8600', fontSize: '14px' }}
                                prefix={Compare.OrderPaidPercent < 0 ? <FallOutlined /> : <RiseOutlined />}
                                suffix="%"
                            />
                        </Space>
                        <Space className={cx('Dashboard_header_item-footer')}>
                            <span>Since Last Month</span>
                        </Space>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={12} lg={12} xl={6}>
                    <div className={cx('Dashboard_header_item')}>
                        <Space className={cx('Dashboard_header_item-title')}>
                            <span>Tiền nhận</span>
                            <div className={cx('Dashboard_header_item-title--icon')}><BookOutlined /></div>
                        </Space>
                        <Space className={cx('Dashboard_header_item-content')}>
                            <Statistic valueStyle={{ color: '#0f04d6', fontSize: '24px', fontWeight: '600' }} formatter={formatter} value={TotalDay.Refunded} ></Statistic>
                            <Statistic
                                value={Compare.OrderRefundPercent}
                                formatter={formatter}
                                precision={2}
                                valueStyle={{ color: Compare.OrderRefundPercent < 0 ? '#cf1322' : '#3f8600', fontSize: '14px' }}
                                prefix={Compare.OrderRefundPercent < 0 ? <FallOutlined /> : <RiseOutlined />}
                                suffix="%"
                            />
                        </Space>
                        <Space className={cx('Dashboard_header_item-footer')}>
                            <span>Since Last Month</span>
                        </Space>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={12} lg={12} xl={6}>
                    <div className={cx('Dashboard_header_item')}>
                        <Space className={cx('Dashboard_header_item-title')}>
                            <span>Tiền hoàn</span>
                            <div className={cx('Dashboard_header_item-title--icon')}><AppstoreOutlined /></div>
                        </Space>
                        <Space className={cx('Dashboard_header_item-content')}>
                            <Statistic valueStyle={{ color: '#0f04d6', fontSize: '24px', fontWeight: '600' }} formatter={formatterVnd} value={TotalDay.TotalAmount} ></Statistic>
                            <Statistic
                                value={Compare.TotalAmountPercent}
                                formatter={formatter}
                                precision={2}
                                valueStyle={{ color: Compare.TotalAmountPercent < 0 ? '#cf1322' : '#3f8600', fontSize: '14px' }}
                                prefix={Compare.TotalAmountPercent < 0 ? <FallOutlined /> : <RiseOutlined />}
                                suffix="%"
                            />
                        </Space>
                        <Space className={cx('Dashboard_header_item-footer')}>
                            <span>Since Last Month</span>
                        </Space>
                    </div>
                </Col>
                <Col xs={24} sm={12} md={12} lg={12} xl={6}>
                    <div className={cx('Dashboard_header_item')}>
                        <Space className={cx('Dashboard_header_item-title')}>
                            <span>Doanh thu</span>
                            <div className={cx('Dashboard_header_item-title--icon')}><DollarOutlined /></div>
                        </Space>
                        <Space className={cx('Dashboard_header_item-content')}>
                            <Statistic valueStyle={{ color: '#0f04d6', fontSize: '24px', fontWeight: '600' }} formatter={formatterVnd} value={TotalDay.TotalRefund} ></Statistic>
                            <Statistic
                                value={Compare.TotalRefund}
                                formatter={formatter}
                                precision={2}
                                valueStyle={{ color: Compare.TotalRefund < 0 ? '#cf1322' : '#3f8600', fontSize: '14px' }}
                                prefix={Compare.TotalRefund < 0 ? <FallOutlined /> : <RiseOutlined />}
                                suffix="%"
                            />
                        </Space>
                        <Space className={cx('Dashboard_header_item-footer')}>
                            <span>Since Last Month</span>
                        </Space>
                    </div>
                </Col>
            </Row>
            <Row gutter={{ xs: 8, sm: 16, md: 20, lg: 20 }}>
                <Col xs={24} sm={24} md={24} lg={18} xl={18}>
                    <div className={cx('Dashboard_body_item-statis')}>
                        <canvas ref={canvasLine} width={1400} height={360} id="chartjs-dashboard-line"></canvas>
                    </div>
                </Col>
                <Col xs={24} sm={24} md={24} lg={6} xl={6}>
                    <div className={cx('Dashboard_body_item-statis')}>
                        <canvas ref={canvasPie} width={360} height={360} id="chartjs-dashboard-pie"></canvas>
                    </div>
                </Col>
            </Row>
            <Row gutter={{ xs: 8, sm: 16, md: 20, lg: 20 }}>
                <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                    <div className={cx('Data_Table_Container')}>
                        <DataTable Data={Data} setDate={setDate} Date={Date} />
                    </div>
                </Col>
            </Row>
        </Content>
    );
}

export default DashBoardComponent;