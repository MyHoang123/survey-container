import React, { useState, memo } from 'react';
import {
    EditOutlined,
    PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Col, Drawer, Form, Input, Row, Select, Space } from 'antd';
import { useEffect } from 'react';
const App = ({ ModalAddNew, handleCloseModalAddNew, UserGroup, handleSubMitAddNew, handleSubMiUpdate, IsModify }) => {
    const [form] = Form.useForm();
    useEffect(() => {
        if (ModalAddNew) {
            form.resetFields();
        }
    }, [ModalAddNew])
    return (
        <Drawer
            title={!IsModify ? "Thêm người dùng" : "Sửa người dùng"}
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
                            name="UserName"
                            label="Tên đăng nhập"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập tên đăng nhập !' }] : null}
                        >
                            <Input placeholder="Nhập tên đăng nhập" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="Pass"
                            label="Mậ khẩu"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng mật khẩu !' }] : null}
                        >
                            <Input.Password
                                style={{ width: '100%' }}
                                placeholder="Nhập mật khẩu"
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="IdGroup"
                            label="Nhóm"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn nhóm người dùng !' }] : null}
                        >
                            <Select placeholder="Chọn nhóm người dùng">
                                {UserGroup.map((value) => (
                                    <Select.Option key={value.ID} value={value.ID}>{value.GroupName}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="FullName"
                            label="Họ và tên"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập họ và tên !' }] : null}
                        >
                            <Input placeholder="Nhập họ và tên" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="Email"
                            label="Email"
                        >
                            <Input
                                style={{ width: '100%' }}
                                placeholder="Nhập email"
                            />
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