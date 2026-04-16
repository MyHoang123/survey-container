import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Col, Form, Input, Row, Select } from 'antd';
import { getShippingLine, isValidISO6346, addNewContRepair, getSZPT, getStOpr } from './Service'
import {
    ScanOutlined,
} from '@ant-design/icons';
import UploadImage from './Upload';
import ScanContainer from "./ScanContainer";
import Camera from "./Camera";
import Swal from 'sweetalert2'
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
function SurveyComponent({ CNTRRepair, OprIDActive }) {
    const [form] = Form.useForm();
    const [OprID, setOprID] = useState([])
    const [StOpr, setStOpr] = useState([])
    const [SzISO, setSzISO] = useState([])
    const [IsScan, setIsScan] = useState(false)
    const [IsCamera, setIsCamera] = useState(false)
    const [ActiveSzPT, setActiveSzPT] = useState(false)
    const navigate = useNavigate()
    const handleSubmitAddCont = (value) => {
        addNewContRepair(value).then((response) => {
            if (response.message.Status === 'success') {
                if (response.data.result.Status === 'Add New') {
                    const Result = response.data.result
                    CNTRRepair.current = {
                        ROWGUID: Result.Data.ROWGUID,
                        CNTRNo: value.CNTRNo,
                        SZTP: value.SZTP,
                        StOpr: StOpr ? StOpr[0] : null
                    }
                    OprIDActive.current = value.OprID
                    navigate('/survey?step=2')
                }
                else {
                    Swal.fire({
                        title: "Cảnh báo",
                        text: "Container đang được báo giá !",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#0b43fc",
                        cancelButtonColor: "rgba(235, 2, 2, 0.95)",
                        confirmButtonText: "Tiếp tục",
                        cancelButtonText: "Hủy bỏ"
                    }).then((result) => {
                        if (result.isConfirmed) {
                            const Result = response.data.result
                            CNTRRepair.current = {
                                ROWGUID: Result.Data.ROWGUID,
                                CNTRNo: Result.Data.CNTRNo,
                                SZTP: Result.Data.SZTP,
                                StOpr: StOpr ? StOpr[0] : null
                            }
                            OprIDActive.current = Result.Data.OprID
                            navigate('/survey?step=2')
                        }
                        else {

                        }
                    });
                }
            }
        })
    }
    const handleScanCntrNo = (CntrNo) => {
        form.setFieldValue('CNTRNo', CntrNo)
    }
    const handleChangeOprID = (value) => {
        getSZPT(value).then((data) => {
            setSzISO(data)
            setActiveSzPT(true)
        })
        getStOpr(value).then((data) => {
            setStOpr(data)
        })
    }
    useEffect(() => {
        getShippingLine().then((data) => {
            setOprID(data)
        })
    }, [])
    return (
        <Form form={form} layout="vertical"
            onFinish={handleSubmitAddCont}
            title='Thông tin container'
            initialValues={{
                CNTRNo: CNTRRepair.current?.CNTRNo,
                OprID: OprIDActive.current,
                SZTP: CNTRRepair.current?.SZTP,
            }}
        >
            {IsScan ? (
                <ScanContainer handleScanCntrNo={handleScanCntrNo} setIsScan={setIsScan} />
            ) : null}
            {IsCamera ? (
                <Camera setIsCamera={setIsCamera} onCaptureDone={(imgs) => {
                    form.setFieldsValue({
                        Image: imgs
                    });
                }} />
            ) : null}
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item
                        name="CNTRNo"
                        label="Số container"
                        getValueFromEvent={(e) => e.target.value.toUpperCase()}
                        rules={[{ required: true, message: 'Vui lòng nhập số container' },
                        {
                            validator: (_, value) => {
                                if (!value) return Promise.resolve();

                                const cntr = value.toUpperCase();

                                return isValidISO6346(cntr)
                                    ? Promise.resolve()
                                    : Promise.reject(new Error('Số container không đúng chuẩn ISO'));
                            }
                        }
                        ]}
                    >
                        <Input readOnly={CNTRRepair.current?.CNTRNo ? true : false} placeholder="Nhập số container" suffix={
                            <ScanOutlined
                                onClick={() => {
                                    setIsScan(true)
                                    // alert('Tính năng đang được phát triển !')
                                }}
                                style={{ cursor: "pointer" }}
                            />
                        }
                        />
                    </Form.Item>

                </Col>
                <Col span={12}>
                    <Form.Item
                        name="OprID"
                        label="Hãng tàu"
                        rules={[{ required: true, message: 'Vui lòng chọn hãng tàu !' }]}
                    >
                        <Select
                            allowClear
                            showSearch
                            disabled={OprIDActive.current ?? false}
                            onChange={handleChangeOprID}
                            placeholder="Chọn hãng tàu"
                            filterOption={(input, option) =>
                                option?.value?.toUpperCase().includes(input.toUpperCase()) ||
                                option?.children?.toString().toUpperCase().includes(input.toUpperCase())
                            }>
                            {OprID.map((value) => (
                                <Select.Option key={value.ROWGUID} value={value.OprID}>{value.OprID} - {value.Name}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={16}>
                <Col span={24}>
                    <Form.Item
                        name="SZTP"
                        label="Kích cở / ISO"
                        rules={[{ required: true, message: 'Vui lòng chọn kích cở !' }]}
                    >
                        <Select
                            disabled={!ActiveSzPT}
                            loading={!ActiveSzPT}
                            allowClear
                            showSearch
                            placeholder="Chọn kích cở"
                            filterOption={(input, option) =>
                                option?.value?.toUpperCase().includes(input.toUpperCase())
                            }>
                            {SzISO.map((value, i) => (
                                <Select.Option key={i} value={value.ISO_SZTP}>{value.ISO_SZTP}</Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Col>
            </Row>
            {!CNTRRepair.current ? (
                <Row gutter={16} justify="space-between">
                    <Col span={24}>
                        <Form.Item
                            name="Image"
                            label="Hình ảnh"
                        >
                            <UploadImage setIsCamera = {setIsCamera}  />
                        </Form.Item>
                    </Col>
                </Row>
            ) : null}

            <Button className={cx('btn_submit_survey')} htmlType='submit' type="primary" >Giám định hư hỏng</Button>
            <div className={cx('Survey_note_container')}>
                <h3>Hướng dẫn</h3>
                <ul className={cx('Survey_note_container-step')}>
                    <li>B1: Nhập thông tin container</li>
                    <li>B2: Giám định hư hỏng</li>
                    <li>B3: Hoàn thành</li>
                    <li><b>Lưu ý</b>: Các cột có đánh dấu <span style={{ color: 'red' }}>*</span> là bắt buộc nhập</li>
                </ul>
                <p>Vui lòng không thoát trang hoặc đăng xuất trong quá trình giám định container</p>
            </div>
        </Form>


    );
}

export default SurveyComponent;