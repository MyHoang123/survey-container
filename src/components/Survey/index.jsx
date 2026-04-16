import { useEffect, useRef, useState } from 'react';
import {
    PlusOutlined,
    ArrowRightOutlined,
} from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Col, Form, Input, Row, Steps } from 'antd';
import InfoCont from './InfoCont'
import Survey from './SurveyUpdate'
import Finish from './Finish'
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
function SurveyComponent() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate()
    const CNTRRepair = useRef()
    const OprID = useRef()
    const step = Number(searchParams.get('step') ?? 1); // "1" → 1
    const items = [
        {
            title: 'Thông tin',
        },
        {
            title: 'Giám định',
        },
        {
            title: 'Hoàn thành',
        },
    ];
    const handleChangeStep = (step) => {
        navigate(`/survey?step=${step + 1}`)
    }
    return (
        <div className={cx('Container_survey')}>
            <div className={cx('Container_survey_step')} style={{ minWidth: '1005' }}>
                <Steps
                    onChange={handleChangeStep}
                    current={step - 1}
                    direction="horizontal"
                    labelPlacement="vertical"
                    responsive={false}
                    items={items}
                />
            </div>
            {step === 3 ? (
                <Finish CNTRRepair={CNTRRepair} OprIDActive={OprID} />
            ) : step === 2 ? (
                <Survey CNTRRepair={CNTRRepair} OprID={OprID} />
            ) : (
                <InfoCont CNTRRepair={CNTRRepair} OprIDActive={OprID} />
            )}
            {/* <Form layout="vertical"
                title='Thông tin container'
                initialValues={{
                }}>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="CNTRNo"
                            label="Số container"
                            rules={[{ required: true, message: 'Vui lòng nhập số container !' }]}
                        >
                            <Input placeholder="Nhập số container" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="OprId"
                            label="Hãng tàu"
                            rules={[{ required: true, message: 'Vui lòng nhập hãng tàu !' }]}
                        >
                            <Input
                                style={{ width: '100%' }}
                                placeholder="Nhập hãng tàu"
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="ISOSZ"
                            label="Kích cở / ISO"
                            rules={[{ required: true, message: 'Vui lòng nhập hãng tàu !' }]}
                        >
                            <Input
                                placeholder="Nhập kích thước container theo chuẩn ISO"
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <h3 className={cx('Container_survey_title')}>Chi tiết hư hỏng</h3>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="COMP_ID"
                            label="Vị trí"
                            rules={[
                                {
                                    required: true,
                                    message: 'Vui lòng chọn loại hư hỏng !',
                                },
                            ]}
                        >
                            <Select
                                placeholder="Chọn loại hư hỏng"
                                optionFilterProp="label"
                                // onChange={onChange}
                                // onSearch={onSearch}
                                options={[
                                    {
                                        value: 'LOI',
                                        label: 'LOI',
                                    },
                                    {
                                        value: 'lucy',
                                        label: 'VÁ ĐẮP',
                                    },
                                    {
                                        value: 'LUNG',
                                        label: 'MUC LUNG',
                                    },
                                    {
                                        value: 'DO',
                                        label: 'DO BAN',
                                    }, {
                                        value: 'MOP',
                                        label: 'MOP',
                                    }, {
                                        value: 'TRÀ',
                                        label: 'TRÀ SƠN',
                                    }, {
                                        value: 'NỨT',
                                        label: 'NỨT',
                                    }, {
                                        value: 'CONG',
                                        label: 'CONG',
                                    },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="REP_ID"
                            label="Phương án"
                            rules={[
                                {
                                    required: true,
                                    message: 'Vui lòng chọn phương án sửa chữa !',
                                },
                            ]}
                        >
                            <Select
                                placeholder="Chọn phương án"
                                optionFilterProp="label"
                                // onChange={onChange}
                                // onSearch={onSearch}
                                options={[
                                    {
                                        value: 'LOI',
                                        label: 'LOI',
                                    },
                                    {
                                        value: 'lucy',
                                        label: 'VÁ ĐẮP',
                                    },
                                    {
                                        value: 'LUNG',
                                        label: 'MUC LUNG',
                                    },
                                    {
                                        value: 'DO',
                                        label: 'DO BAN',
                                    }, {
                                        value: 'MOP',
                                        label: 'MOP',
                                    }, {
                                        value: 'TRÀ',
                                        label: 'TRÀ SƠN',
                                    }, {
                                        value: 'NỨT',
                                        label: 'NỨT',
                                    }, {
                                        value: 'CONG',
                                        label: 'CONG',
                                    },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={8}>
                        <Form.Item
                            name="DAMGE"
                            label="Chiều dài"
                          
                        >
                            <Input
                             disabled
                            />
                        </Form.Item>
                    </Col>
                     <Col span={8}>
                        <Form.Item
                            name="DAMGE"
                            label="Số lượng"
                        >
                            <Input
                             disabled

                            />
                        </Form.Item>
                    </Col>
                     <Col span={8}>
                        <Form.Item
                            name="DAMGE"
                            label="Đơn vị"
                          
                        >
                            <Input
                             disabled
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="DAMGE"
                            label="Tiền cược"
                           
                        >
                            <Input
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Button className={cx('btn_submit_survey')} htmlType='submit' type="primary" disabled>Giám định hư hỏng</Button>
            </Form>
            <div className={cx('Survey_note_container')}>
                <h3>Hướng dẫn</h3>
                <ul className={cx('Survey_note_container-step')}>
                    <li>B1: Nhập thông tin container</li>
                    <li>B2: Giám định hư hỏng</li>
                    <li>B3: Hoàn thành</li>
                </ul>
                <p>Vui lòng không thoát trang hoặc đăng xuất trong quá trình giám định container</p>
            </div> */}

        </div>

    );
}

export default SurveyComponent;