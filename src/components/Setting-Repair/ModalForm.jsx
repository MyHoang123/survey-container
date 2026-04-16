import React, { useState, memo } from 'react';
import {
    EditOutlined,
    PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Col, Drawer, Form, Input, Row, Space, Select } from 'antd';
import { useEffect } from 'react';
const App = ({ ModalAddNew, handleCloseModalAddNew, handleSubMitAddNew, handleSubMiUpdate, IsModify, CompID, RepID }) => {
    const [form] = Form.useForm();
    useEffect(() => {
        if (ModalAddNew) {
            form.resetFields();
        }
    }, [ModalAddNew])
    return (
        <Drawer
            title={!IsModify ? "Thêm phương án" : "Sửa phương án"}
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
            <Form form={form} layout="vertical" onFinish={!IsModify ? handleSubMitAddNew : (e) => handleSubMiUpdate(e, IsModify)}
                initialValues={{
                    CreateBy: localStorage.getItem('FullName') ? JSON.parse(localStorage.getItem('FullName')) : null,
                    CreateTime: new Date().toISOString().split("T")[0]
                }}
            >
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="COMP_ID"
                            label="Bộ phận hư hỏng"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn hư hỏng !' }] : null}
                        >
                            <Select
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }
                                placeholder="Chọn nhóm người dùng">
                                {CompID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.COM_ID}>{value.COM_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                     <Col span={12}>
                        <Form.Item
                            name="REP_ID"
                            label="Mã sửa chữa"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập mã sửa chữa !' }] : null}
                        >
                            <Select
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }
                                placeholder="Chọn nhóm người dùng">
                                {RepID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.REP_ID}>{value.REP_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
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