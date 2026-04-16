import React, { Fragment, memo, useEffect, useState } from 'react';
import { Modal, Timeline, Table } from 'antd';
import { getHistory, getDetailInv } from './Sevice'
import Loader from './Loader';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
const App = ({ isModalOpen, setIsModalOpen }) => {
    const [content, setContent] = useState([])
    const [loadHis, setLoadHis] = useState(true)

    const [Invs, setInvs] = useState([])
    const [loadInv, setLoadInv] = useState(true)

    const columns = [
        {
            title: 'STT',
            key: 'stt',
            align: 'center',
            render: (_, __, index) => index + 1,
        },
        {
            title: 'Số phiếu tính cước',
            dataIndex: 'DRAFT_INV_NO',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Mã biểu cước',
            dataIndex: 'TRF_CODE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Tên biểu cước',
            dataIndex: 'TRF_DESC',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Loại công việc',
            dataIndex: 'CNTR_JOB_TYPE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'PTGN',
            dataIndex: 'DMETHOD_CD',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Kích cỡ ISO',
            dataIndex: 'CARGO_TYPE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Hàng/rỗng',
            dataIndex: 'FE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Nội/ngoại',
            dataIndex: 'IsLocal',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Số lượng',
            dataIndex: 'QTY',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Đơn giá',
            dataIndex: 'standard_rate',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Chiết khấu (%)',
            dataIndex: 'DIS_RATE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Đơn giá CK',
            dataIndex: 'extra_rate',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Đơn giá sau CK',
            dataIndex: 'UNIT_RATE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Thành tiền',
            dataIndex: 'AMOUNT',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Thuế (%)',
            dataIndex: 'VAT_RATE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Tiền thuế',
            dataIndex: 'VAT',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'TAMOUNT',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
            render: (value) =>
                value != null
                    ? Number(value).toLocaleString('vi-VN') + ' ₫'
                    : '',
        },
        {
            title: 'Ghi chú',
            dataIndex: 'NOTE',
            align: 'center',
            key: 'id',
            // sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
    ]
    const handleOk = () => {
        setIsModalOpen({ IsOpen: false, Book: null, Id: null });
        setContent([])
    };
    const handleCancel = () => {
        setIsModalOpen({ IsOpen: false, Book: null, Id: null });
        setContent([])
        setInvs([])
    };
    useEffect(() => {
        if (isModalOpen.Id) {
            getDetailInv(isModalOpen.Book).then((response) => {
                setLoadInv(false)
                if (response.data.success) {
                    setInvs(response.data.data)
                }
            }).catch((err) => {
                console.log(err)
            })
            getHistory(isModalOpen.Id).then((response) => {
                setLoadHis(false)
                if (response.data.status) {
                    setContent(response.data.data)
                }
            }).catch((err) => {
                console.log(err)
            })
        }
        return () => {
            setLoadInv([])
            setLoadInv(true)
            setLoadHis(true)
            setLoadHis([])

        }
    }, [isModalOpen])
    return (
        <Modal
            title="Dịch vụ thanh toán"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen.IsOpen}
            width={1000}
            centered
            onOk={handleOk}
            onCancel={handleCancel}
        >
            {loadInv ? (
                <Fragment>
                    <Loader />
                    <Loader />
                </Fragment>
            ) : (
                <Fragment>
                    <div className={cx('Header_modal')}>
                        <h6><b>HDDT:</b> {Invs.length > 0 ? Invs[0]?.INV_NO : 'Đơn hàng chưa xuất hóa đơn'}</h6>
                        <h6>ID: {isModalOpen.Book}</h6>
                    </div>
                    <Table rowKey="id" className='Header_table' columns={columns} dataSource={Invs} pagination={false} scroll={{ x: 'max-content' }} style={{marginBottom:'10px'}} />
                    {loadHis ? (
                        <Loader />
                    ) : (
                        <Fragment>
                            <span className={cx('Title_history')}>Lịch sử giao dịch</span>
                            <div className={cx('Modal_Timeline')}>
                                <Timeline>
                                    {content.map((val, i) => (
                                        <Timeline.Item key={i} color={val.api_endpoint === 'pg-paygate-create-order' ? 'blue' : val.api_endpoint === 'pg-paygate-check-status' ? 'blue' : val.api_endpoint === 'green' ? 'Thanh toán giao dịch' : 'cyan'} >
                                            <div style={{ fontWeight: 500 }}>{val.created_at}</div>
                                            <span style={{ color: '#000' }}>
                                                {val.api_endpoint === 'pg-paygate-create-order' ? 'Khởi tạo giao dịch' : val.api_endpoint === 'pg-paygate-check-status' ? 'Kiểm tra giao dịch' : val.api_endpoint === 'pg-paygate-ipn' ? 'Thanh toán giao dịch' : 'Hoàn trả giao dịch'}
                                            </span>
                                        </Timeline.Item>

                                    ))}
                                </Timeline>
                            </div>
                        </Fragment>
                    )}
                </Fragment>
            )}

        </Modal>
    );
};
export default memo(App);