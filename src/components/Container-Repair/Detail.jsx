import React, { Fragment, memo, useEffect, useState, useMemo, useRef } from 'react';
import { PrinterOutlined, DownloadOutlined } from '@ant-design/icons';
import { Modal, Table, Button, Image } from 'antd';
import { getContainerRepairDetail, downloadImagesByContainer, getRulesOprDetail } from './Service'
import { useReactToPrint } from "react-to-print";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { InspectionPDF } from './PrintPdf';
import PrintContent from './PrintContent';
import Loader from './Loader';
const App = ({ isModalOpen, setIsModalOpen, cx }) => {
    console.log(isModalOpen)
    const [content, setContent] = useState([])
    const [Images, setImages] = useState([])
    const [canPrint, setCanPrint] = useState(false);
    const [loadDTL, setLoadDTL] = useState(true)
    const contentRef = useRef(null);
    const reactToPrintFn = useReactToPrint({ contentRef });

    const columns = [
        {
            title: 'STT',
            key: 'ID',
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
            width: 200,
            dataIndex: 'REP_ID',
            ellipsis: true,
            render: (_, record) => `${record.REP_ID.toUpperCase()} - ${record.REP_NAME ?? ' '}`

        },
        {
            title: 'Chiều dài',
            key: 'ID',
            width: 100,
            dataIndex: 'WIDTH',
            ellipsis: true
        },
        {
            title: 'Chiều rộng',
            key: 'ID',
            width: 120,
            dataIndex: 'HEIGHT',
            ellipsis: true
        },
        {
            title: 'Thời gian',
            key: 'ID',
            width: 130,
            dataIndex: 'HOURS',
            ellipsis: true
        },
        {
            title: 'Số lượng',
            key: 'ID',
            width: 90,
            dataIndex: 'QUANTITY',
            ellipsis: true
        },
        {
            title: 'Đơn vị',
            key: 'ID',
            width: 90,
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
            title: 'Giá cước',
            key: 'ID',
            dataIndex: 'AMOUNT',
            ellipsis: true,
            render: (value) =>
                value !== null && value !== undefined
                    ? new Intl.NumberFormat('vi-VN').format(value)
                    : ''
        },
        {
            title: 'Hình ảnh',
            key: 'ID',
            width: 300,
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

    ]

    const handleCancel = () => {
        setIsModalOpen({ IsOpen: false, Id: null });
        setContent([])
    };

    useEffect(() => {
        if (isModalOpen.Id) {
            getContainerRepairDetail(isModalOpen.Id).then((data) => {
                console.log(data)
                setContent(data.data)
                setImages(data.images)
                setLoadDTL(false)
            })
        }
        return () => {
            setContent([])
            setLoadDTL(false)
        }
    }, [isModalOpen])
    const Total = useMemo(() => {
        const totalPrice = content.reduce((sum, item) => {
            return sum + (item.PRICE || 0);
        }, 0);
        return totalPrice
    }, [content])
    return (
        <Modal
            title="Chi tiết hư hỏng"
            closable={{ 'aria-label': 'Custom Close Button' }}
            className='Print_TC'
            open={isModalOpen.IsOpen}
            width={1100}
            onCancel={handleCancel}
            centered
            footer={[
                <Button key="cancel" onClick={handleCancel}>
                    Đóng
                </Button>,
                <Button
                    key="print"
                    type='primary'
                    icon={<PrinterOutlined />}
                    onClick={reactToPrintFn}
                    style={{
                        marginRight: '8px'
                    }}
                >
                    In phiếu
                </Button>,
                <PDFDownloadLink
                    key='export-pdf'
                    document={<InspectionPDF isModalOpen={isModalOpen} content={content} Images = {Images} />}
                    fileName={`${isModalOpen.CNTRNo} - ${isModalOpen.Id}`}
                    style={{ textDecoration: "none" }}
                >
                    {({ loading }) => (
                        <Button
                            style={{
                                background: "#f86927",
                                borderColor: "#fa5c13",
                                color: "#fff"
                            }}
                            icon={<DownloadOutlined />}
                        >
                            {loading ? "Generating..." : "Download PDF"}
                        </Button>
                    )}
                </PDFDownloadLink>,
                <Button
                    key="export-image"
                    variant="solid"
                    // type='cyan'
                    color='cyan'
                    icon={<DownloadOutlined />}
                    onClick={() => downloadImagesByContainer(isModalOpen.CNTRNo, content, Images)}
                    // onClick={reactToPrintFn}
                    style={{
                        marginLeft: '8px'
                    }}
                >
                    Tải ảnh
                </Button>,
            ]}
        >
            {loadDTL ? (
                <Fragment>
                    <Loader />
                    <Loader />
                </Fragment>
            ) : (
                <Fragment>
                    <Table rowKey="ID" className={'Header_table'} columns={columns} dataSource={content} pagination={false} style={{ marginBottom: '10px' }} scroll={{ y: 85 * 5, x: 1500 }} />
                    <div className={cx('Repair_detail_images')}>
                        <h4>Hình ảnh</h4>
                        <div className={cx('Images_Repair_container')}>
                            {Images.map((image, index) => (
                                <>
                                    <Image
                                        key={index}
                                        className={cx('Images-Repair')}
                                        width={65} 
                                        height={65}
                                        alt="image"
                                        src={`${import.meta.env.VITE_API_URL}/public/${image.PATH}`}
                                    />
                                </>
                            ))}
                        </div>
                    </div>
                    <div className={cx('Repair_detail_sumary')}>
                        <h4>Tổng cộng</h4>
                        <h4>{new Intl.NumberFormat('vi-VN').format(Total)} USD</h4>
                    </div>
                    {isModalOpen.RULES_OPR === 1 ? (
                        <>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Giới hạn thu</h4>
                                <h4>Không thu</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tổng thu</h4>
                                <h4>0 VND</h4>
                            </div>
                        </>
                    ) : isModalOpen.RULES_OPR === 2 ? (
                        <>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tỷ giá</h4>
                                <h4>{isModalOpen.Exchange_Rate}</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tổng thu</h4>
                                <h4> {new Intl.NumberFormat('vi-VN').format(
                                    Math.ceil((isModalOpen.TOTAL / isModalOpen.Exchange_Rate) / 1000) * 1000
                                )} VND</h4>
                            </div>
                        </>
                    ) : isModalOpen.RULES_OPR === 3 ? (
                        <>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Giới hạn thu</h4>
                                <h4>{isModalOpen.Limit_opr} USD</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tỷ giá</h4>
                                <h4>{isModalOpen.Exchange_Rate}</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tổng thu</h4>
                                <h4>  {new Intl.NumberFormat('vi-VN').format(
                                    Math.ceil((isModalOpen.TOTAL / isModalOpen.Exchange_Rate) / 1000) * 1000
                                )} VND</h4>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tỷ giá</h4>
                                <h4>{isModalOpen.Exchange_Rate}</h4>
                            </div>
                            <div className={cx('Repair_detail_sumary')}>
                                <h4>Tổng thu</h4>
                                <h4>  {new Intl.NumberFormat('vi-VN').format(
                                    Math.ceil((isModalOpen.TOTAL / isModalOpen.Exchange_Rate) / 1000) * 1000
                                )} VND</h4>
                            </div>
                        </>
                    )}
                </Fragment>
            )}
            <PrintContent content={content} cx={cx} canPrint={canPrint} setCanPrint={setCanPrint} Total={Total} isModalOpen={isModalOpen} contentRef={contentRef} />
        </Modal>
    );
};
export default memo(App);