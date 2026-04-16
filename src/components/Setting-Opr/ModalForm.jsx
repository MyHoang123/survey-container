import React, { useState, memo } from 'react';
import {
    EditOutlined,
    PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Col, Drawer, Form, Input, Row, Space, Select, InputNumber } from 'antd';
import { useEffect } from 'react';
const App = ({ ModalAddNew, handleCloseModalAddNew, handleSubMitAddNew, IsModify, ShippingLine, TypeRules }) => {
    const [form] = Form.useForm();
    const [CheckType, setCheckType] = useState(false)
    const handleChangeType = (e) => {
        if (e === 3) {
            setCheckType(true)
        }
        else {
            setCheckType(false)
        }
    }
    useEffect(() => {
        if (ModalAddNew) {
            form.resetFields();
        }
        return () => {
            setCheckType(false)
        }
    }, [ModalAddNew])
    return (
        <Drawer
            title={!IsModify ? "Thêm cấu hình" : "Sửa cấu hình"}
            width={720}
            onClose={handleCloseModalAddNew}
            open={ModalAddNew}
            styles={{
                body: {
                    paddingBottom: 80,
                },
            }}
            extra={
                <Space>
                    <Button color="danger" variant="outlined" onClick={handleCloseModalAddNew}>Hủy</Button>
                </Space>
            }
        >
            <Form form={form} layout="vertical" onFinish={!IsModify ? handleSubMitAddNew : null}
                initialValues={CheckType ? {
                    TypeSz20: 0,
                    TypeSz40: 0,
                    MinSz20: 0,
                    MinSz40: 0,
                    CreateBy: localStorage.getItem('FullName') ? JSON.parse(localStorage.getItem('FullName')) : null,
                    CreateTime: new Date().toISOString().split("T")[0]
                } : {
                    CreateBy: localStorage.getItem('FullName') ? JSON.parse(localStorage.getItem('FullName')) : null,
                    CreateTime: new Date().toISOString().split("T")[0]
                }}
            >
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="OPR_ID"
                            label="Hãng tàu"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn hãng tàu !' }] : null}
                        >
                            <Select placeholder="Chọn hãng tàu"
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {ShippingLine.map((value) => (
                                    <Select.Option key={value.OprID} value={value.OprID}>{value.OprID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="Type"
                            label="Hình thức"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng hình thức !' }] : null}
                        >
                            <Select onChange={handleChangeType} placeholder="Chọn hình thức">
                                {TypeRules.map((value) => (
                                    <Select.Option key={value.ID} value={value.ID}>{value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
                {CheckType ? (
                    <>
                        <Row gutter={16}>
                            <Col span={6}>
                                <Form.Item
                                    label="SzPT"
                                >
                                    <Input defaultValue={'20'} disabled />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    name="LimitSz20"
                                    label="Giới hạn thu"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập giới hạn thu cont size 20' }] : null}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        style={{ width: '100%' }}
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    />
                                </Form.Item>
                            </Col>

                            <Col span={6}>
                                <Form.Item
                                    name="TypeSz20"
                                    label="Loại thu"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn Loại thu cont size 20' }] : null}
                                >
                                    <Select placeholder="Chọn loại">
                                        <Select.Option value={0}>Thu phần dư</Select.Option>
                                        <Select.Option value={1}>Thu toàn bộ</Select.Option>
                                    </Select>
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    name="MinSz20"
                                    label="Nhỏ nhất"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập giới hạn thu cont size 20' }] : null}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        style={{ width: '100%' }}
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                        <Row gutter={16}>
                            <Col span={6}>
                                <Form.Item
                                    label="SzPT"
                                >
                                    <Input defaultValue={'40'} disabled />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    name="LimitSz40"
                                    label="Giới hạn thu"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập giới hạn thu cont size 40' }] : null}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        style={{ width: '100%' }}
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    />

                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    name="TypeSz40"
                                    label="Loại thu"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn loại thu thu cont size 40' }] : null}
                                >
                                    <Select placeholder="Chọn loại">
                                        <Select.Option value={0}>Thu phần dư</Select.Option>
                                        <Select.Option value={1}>Thu toàn bộ</Select.Option>
                                    </Select>

                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item
                                    name="MinSz40"
                                    label="Nhỏ nhất"
                                    rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập nhỏ nhất cont size 40' }] : null}
                                >
                                    <InputNumber
                                        min={0}
                                        step={0.01}
                                        style={{ width: '100%' }}
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                    />

                                </Form.Item>
                            </Col>
                        </Row></>
                ) : null}

                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="CreateBy"
                            label="Người tạo"
                        >
                            <Input
                                disabled
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="CreateTime"
                            label="Thời gian tạo"
                        >
                            <Input
                                disabled
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <div style={{ textAlign: 'right' }}>
                    {!IsModify ? (
                        <Button htmlType='submit' color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button>
                    ) : (
                        <Button htmlType='submit' color="cyan" variant="outlined" icon={<EditOutlined />}>Cập nhật</Button>
                    )}
                </div>
            </Form>
        </Drawer>
    );
};
export default memo(App);