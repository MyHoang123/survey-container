import React, { memo, useEffect } from 'react';
const App = ({ cx, canPrint, setCanPrint, content, Total, isModalOpen, contentRef }) => {
    useEffect(() => {
        if (canPrint) {
            window.print()
        }
        return () => {
            setCanPrint(false)
        }
    }, [canPrint])
    return (
        <div ref={contentRef} className='Print_TC'>
            <div className={cx('Content_Print')}>
                <img className={cx('Content_Print--img')} src='/logoITC1.png' />
                <h1 className={cx('Content_Print_Title')}>PHIẾU THU TIỀN CƯỢC</h1>
                <div className={cx('Content_Print_Content')}>
                    <div className={cx('Content_Print_Content-Info')}>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                            <h3>Số phiếu</h3>
                            <span>{isModalOpen.ORDER_CODE}</span>
                        </div>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                            <h3>Số Container</h3>
                            <span>{isModalOpen.CNTRNo}</span>
                        </div>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                            <h3>Hãng tàu</h3>
                            <span>{isModalOpen.OprID}</span>
                        </div>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                            <h3>Kích cở</h3>
                            <span>{isModalOpen.SZTP}</span>
                        </div>
                    </div>
                    <div className='Print-Block'>
                        <h3 className={cx('Content_Print_Content-Subtitle')}>Thông tin sửa chữa</h3>
                        <div className={cx('Content_Print_Content-Repair--container')}>
                            <table className={cx('Content_Print_Content-Repair')}>
                                <thead>
                                    <tr>
                                        <th>Hư hỏng</th>
                                        <th>Sửa chữa</th>
                                        <th>Chiều dài</th>
                                        <th>Chiều rộng</th>
                                        <th>Số lượng</th>
                                        <th>Thời gian</th>
                                        <th>Đơn vị</th>
                                        <th>Thu cược</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {content.map((value) => (
                                        <tr key={value.ID}>
                                            <td>{value.COMP_ID.toUpperCase()} - {value.COMP_NAME}</td>
                                            <td>{value.REP_ID.toUpperCase()} - {value.REP_NAME}</td>
                                            <td>{value.WIDTH}</td>
                                            <td>{value.HEIGHT}</td>
                                            <td>{value.QUANTITY}</td>
                                            <td>{value.HOURS}</td>
                                            <td>{value.UNIT}</td>
                                            <td>{new Intl.NumberFormat('vi-VN').format(value.PRICE ?? 0)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'left', fontWeight: 'bold', borderRight: 'none' }}>
                                            Tổng cộng
                                        </td>
                                        <td style={{ textAlign: 'right', fontWeight: 'bold', borderLeft: 'none' }}>
                                            {new Intl.NumberFormat('vi-VN').format(Total)}
                                        </td>
                                    </tr>

                                    {isModalOpen.RULES_OPR === 3 ? (
                                        <tr>
                                            <td colSpan={7} style={{ textAlign: 'left', fontWeight: 'bold', borderRight: 'none' }}>
                                                Giới hạn thu
                                            </td>
                                            <td style={{ textAlign: 'right', fontWeight: 'bold', borderLeft: 'none' }}>
                                                {isModalOpen.Limit_opr} USD
                                            </td>
                                        </tr>
                                    ) : null}
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'left', fontWeight: 'bold', borderRight: 'none' }}>
                                            Tỷ giá
                                        </td>
                                        <td style={{ textAlign: 'right', fontWeight: 'bold', borderLeft: 'none' }}>
                                            {isModalOpen.Exchange_Rate}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colSpan={7} style={{ textAlign: 'left', fontWeight: 'bold', borderRight: 'none' }}>
                                            Tổng thu
                                        </td>
                                        <td style={{ textAlign: 'right', fontWeight: 'bold', borderLeft: 'none' }}>
                                            {new Intl.NumberFormat('vi-VN').format(
                                                Math.ceil((isModalOpen.TOTAL / isModalOpen.Exchange_Rate) / 1000) * 1000
                                            )} VND
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                    <div className='Print-Block'>
                        <div className={cx('Content_Print_Content-Info')}>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                                <h3>Nhân viên</h3>
                                <span>{isModalOpen.SurveyBy}</span>
                            </div>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                                <h3>Thời gian</h3>
                                <span> {isModalOpen.SurveyDate.replace("T", " ").replace("Z", "").split(".")[0]} </span>
                            </div>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                            </div>
                        </div>
                        <div className={cx('Content_Print_Content-Signature')}></div>
                        <div className={cx('Content_Print_Content-Info')}>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                                Khách hàng
                            </div>
                            <div className={cx('Content_Print_Content-Info--Id')}>

                            </div>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                            </div>
                            <div className={cx('Content_Print_Content-Info--Id')}>
                                <h3 className={cx('Content_Print_Content-Signature--title')}>Người lập phiếu</h3>
                                <span>{JSON.parse(localStorage.getItem('FullName'))}</span>
                            </div>
                        </div>
                    </div>

                    {/* <div className={cx('Content_Print_Content-Signature')}>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                        </div>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                          
                        </div>
                        <div className={cx('Content_Print_Content-Info--Id')}>
                        </div>
                        <div className={cx('Content_Print_Content-Info')}>
                            {JSON.parse(localStorage.getItem('FullName'))} 12345
                        </div>
                    </div> */}
                </div>
            </div>
            <div className={cx('Content_print_QRCODE')}>
                <h2>Tài khoản thu cược</h2>
                <img src="/QR_CODE_PAY.png" alt="" />
                <h3>NOI DUNG CK: {isModalOpen.CNTRNo} {isModalOpen.ORDER_CODE?.split('/')[2]}</h3>
            </div>
        </div>

    );
};
export default memo(App);