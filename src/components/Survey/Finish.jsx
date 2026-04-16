import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Col, Form, Input, Row, Table, Image, Space } from 'antd';
import { getRepairDetail, updateContRepair, deleteRepairDetail, getRulesDetail, getExchangeRate } from './Service';
import Swal from 'sweetalert2';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
function SurveyComponent({ CNTRRepair, OprIDActive }) {
    const [RepairDetail, setRepairDetail] = useState([])
    const [ExchangeRate, setExchangeRate] = useState(0)
    const [LimitSurvey, setLimitSurvey] = useState([])
    const navigate = useNavigate()
    const columns = [
        {
            title: 'STT',
            key: 'stt',
            width: 70,
            render: (_, __, index) => index + 1
        },
        {
            title: 'Hư hỏng',
            key: 'ID',
            dataIndex: 'COMP_ID',
            ellipsis: true,
            render: (_, record) => `${record.COMP_ID.toUpperCase()} - ${record.COMP_NAME ?? ' '}`
        },
        {
            title: 'Sửa chữa',
            key: 'ID',
            dataIndex: 'REP_ID',
            ellipsis: true,
            render: (_, record) => `${record.REP_ID.toUpperCase()} - ${record.REP_NAME ?? ' '}`

        },
        {
            title: 'Chiều dài',
            key: 'ID',
            dataIndex: 'WIDTH',
            ellipsis: true
        },
        {
            title: 'Chiều rộng',
            key: 'ID',
            dataIndex: 'HEIGHT',
            ellipsis: true
        },
        {
            title: 'Thời gian',
            key: 'ID',
            dataIndex: 'HOURS',
            ellipsis: true
        },
        {
            title: 'Số lượng',
            key: 'ID',
            dataIndex: 'QUANTITY',
            ellipsis: true
        },
        {
            title: 'Đơn vị',
            key: 'ID',
            dataIndex: 'UNIT',
            ellipsis: true
        },
        {
            title: 'Thu cược',
            key: 'ID',
            dataIndex: 'PRICE',
            ellipsis: true,
            render: (value) =>
                value !== null && value !== undefined
                    ? new Intl.NumberFormat('vi-VN').format(value)
                    : ''
        },
        {
            title: 'Hình ảnh',
            key: 'ID',
            dataIndex: 'Image',
            ellipsis: true,
            render: (value, record) => {
                if (!value || value.length === 0) return null;

                return (
                    <div style={{ display: 'flex', gap: 8 }}>
                        {value.map((image, index) => (
                            <Image
                                key={index}
                                className={cx('Images-Repair')}
                                width={40}
                                height={40}
                                alt="image"
                                src={`${import.meta.env.VITE_API_URL}/public/${image.PATH}`}
                            />
                        ))}
                    </div>
                );
            }
        },
        {
            title: 'Thao tác',
            key: 'ID',
            // dataIndex: 'UNIT',
            ellipsis: true,
            render: (record) => {
                return <Button onClick={() => handleClickDelete(record.ID)} color="danger" variant="outlined">
                    Xóa
                </Button>
            }
        },

    ]
    const handleClickFinish = () => {
        const DataUpdate = {
            RULES_OPR: CNTRRepair.current?.StOpr?.Type,
            Limit_opr: CNTRRepair.current?.SZTP.charAt(0) === '2' ? LimitSurvey[0]?.LimitSz20 : LimitSurvey[0]?.LimitSz40,
            Exchange_Rate: ExchangeRate,
            Total: TotalSum
        }
        updateContRepair(CNTRRepair.current?.ROWGUID, DataUpdate).then((response) => {
            if (response.message.Status === 'success') {
                CNTRRepair.current = null //reset Cont
                OprIDActive.current = null //reset Size Cont
                Swal.fire({
                    icon: "success",
                    title: "Thành công",
                    text: "Giám định thành công",
                }).then(() => {
                    navigate('/survey')
                });
            }

        })
    }
    const handleClickDelete = (Id) => {
        deleteRepairDetail(Id).then(() => {
            const DataNew = RepairDetail.filter((value) => value.ID !== Id)
            setRepairDetail(DataNew)
        })
    }
    useEffect(() => {
        if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(CNTRRepair.current?.ROWGUID) && OprIDActive.current) {
            getRepairDetail(CNTRRepair.current?.ROWGUID).then((data) => {
                setRepairDetail(data)
            })
            getExchangeRate().then((response) => {
                if (response.length > 0) {
                    const rate = response[0].USD / response[0].VND
                    setExchangeRate(rate)
                }
            })
            if (CNTRRepair.current?.StOpr?.Type === 3) {
                if (CNTRRepair.current?.StOpr?.ID) {
                    getRulesDetail(CNTRRepair.current?.StOpr?.ID).then((response) => {
                        console.log(response)
                        setLimitSurvey(response)
                    })
                }
            }
        }
        else {
            navigate('/survey')
        }
    }, [])
    const Total = useMemo(() => {
        const totalPrice = RepairDetail.reduce((sum, item) => {
            return sum + (item.PRICE || 0);
        }, 0);
        return totalPrice
    }, [LimitSurvey, RepairDetail])
    const TotalSum = useMemo(() => {
        if (LimitSurvey.length > 0) {
            const totalPrice = RepairDetail.reduce((sum, item) => {
                return sum + (item.PRICE || 0);
            }, 0);
            const Limit = CNTRRepair.current?.SZTP.charAt(0) === '2' ? LimitSurvey[0].LimitSz20 : LimitSurvey[0].LimitSz40
            const ckType = CNTRRepair.current?.SZTP.charAt(0) === '2' ? LimitSurvey[0].TypeSz20 : LimitSurvey[0].TypeSz40
            const ckMin = CNTRRepair.current?.SZTP.charAt(0) === '2' ? LimitSurvey[0].MinSz20 : LimitSurvey[0].MinSz40
            if (ckType) {
                const Total = totalPrice - Limit
                if (Total <= 0) {
                    return 0
                }
                if (Total >= ckMin) {
                    return Total
                } else {
                    return  ckMin
                }
            }
            else {
                const Total = totalPrice - Limit
                if (Total <= 0) {
                    return 0
                }
                if (totalPrice < ckMin) {
                    return ckMin;
                }
                return totalPrice;
            }
        }
        else {
            const totalPrice = RepairDetail.reduce((sum, item) => {
                return sum + (item.PRICE || 0);
            }, 0);
            if (CNTRRepair.current?.StOpr?.Type === 1) {
                return totalPrice - totalPrice

            }
            return totalPrice

        }
    }, [LimitSurvey, RepairDetail])
    return (
        <Form layout="vertical"
            title='Thông tin container'
            initialValues={{
                CNTRNo: CNTRRepair.current?.CNTRNo,
                OprID: OprIDActive.current,
                SZTP: CNTRRepair.current?.SZTP,
                // StOpr: CNTRRepair.current?.StOpr,
            }}
        >
            <h3>Thông tin container</h3>
            <Row gutter={16}>
                <Col span={10}>
                    <Form.Item
                        name="CNTRNo"
                        label="Số container"
                    >
                        <Input readOnly />
                    </Form.Item>
                </Col>
                <Col span={7}>
                    <Form.Item
                        name="OprID"
                        label="Hãng tàu"
                    >
                        <Input readOnly />
                    </Form.Item>
                </Col>
                <Col span={7}>
                    <Form.Item
                        name="SZTP"
                        label="Kích cở"
                    >
                        <Input readOnly />
                    </Form.Item>
                </Col>
                {/* <Col span={7}>
                    <Form.Item
                        name="StOpr"
                        label="Kích cở"
                    >
                        <Input readOnly />
                    </Form.Item>
                </Col> */}
            </Row>
            <h3>Chi tiết hư hỏng</h3>
            <div className={cx('Repair_detail_container')}>
                <Table scroll={{ x: 'max-content' }} rowKey="ID" className='Header_table' columns={columns} dataSource={RepairDetail} pagination={false} />
                <div className={cx('Repair_detail_sumary')}>
                    <h4>Tổng cộng</h4>
                    <h4>{new Intl.NumberFormat('vi-VN').format(Total)} USD</h4>
                </div>
                {
                    CNTRRepair.current?.StOpr ? (
                        CNTRRepair.current.StOpr.Type === 1 ? (
                            <>
                                <div className={cx('Repair_detail_sumary')}>
                                    <h4>Giới hạn thu</h4>
                                    <h4>Không thu</h4>
                                </div>
                                <div className={cx('Repair_detail_sumary')}>
                                    <h4>Tổng thu</h4>
                                    <h4>{new Intl.NumberFormat('vi-VN').format(TotalSum)} VND</h4>
                                </div>
                            </>
                        ) : (
                            CNTRRepair.current.StOpr.Type === 3 ? (
                                <>
                                    <div className={cx('Repair_detail_sumary')}>
                                        <h4>Giới hạn thu</h4>
                                        <h4>{new Intl.NumberFormat('vi-VN').format(CNTRRepair.current?.SZTP.charAt(0) === '2' ? LimitSurvey[0]?.LimitSz20 : LimitSurvey[0]?.LimitSz40)} USD</h4>
                                    </div>
                                    <div className={cx('Repair_detail_sumary')}>
                                        <h4>Tỷ giá</h4>
                                        <h4>{ExchangeRate}</h4>
                                    </div>
                                    <div className={cx('Repair_detail_sumary')}>
                                        <h4>Tổng thu</h4>
                                        <h4>{new Intl.NumberFormat('vi-VN').format(
                                            Math.ceil((TotalSum / ExchangeRate) / 1000) * 1000
                                        )} VND</h4>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className={cx('Repair_detail_sumary')}>
                                        <h4>Tỷ giá</h4>
                                        <h4>{ExchangeRate}</h4>
                                    </div>
                                    <div className={cx('Repair_detail_sumary')}>
                                        <h4>Tổng thu</h4>
                                        <h4>{new Intl.NumberFormat('vi-VN').format(
                                            Math.ceil((TotalSum / ExchangeRate) / 1000) * 1000
                                        )} VND</h4>
                                    </div>
                                </>
                            )
                        )
                    ) : (
                        <>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tỷ giá</h4>
                                <h4>{ExchangeRate}</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tổng thu</h4>
                                <h4>{new Intl.NumberFormat('vi-VN').format(
                                    Math.ceil((TotalSum / ExchangeRate) / 1000) * 1000
                                )} VND</h4>
                            </div>
                        </>
                    )
                }

            </div>
            <Button className={cx('btn_submit_survey')} onClick={handleClickFinish} type="primary" variant="solid" >Hoàn thành giám định</Button>
        </Form>


    );
}

export default SurveyComponent;