import React, { useState, memo } from 'react';
import {
    EditOutlined,
    PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Col, Drawer, Form, Input, InputNumber, Row, Space } from 'antd';
import { useEffect } from 'react';
const App = ({ ModalAddNew, handleCloseModalAddNew, handleSubMitAddNew, handleSubMiUpdate, IsModify }) => {
    const [form] = Form.useForm();
    useEffect(() => {
        if (ModalAddNew) {
            form.resetFields();
        }
    }, [ModalAddNew])
    return (
        <Drawer
            title={!IsModify ? "Thêm phương án" : "Sửa tỷ giá"}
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
                            name="USD"
                            label="USD"
                        >
                            <InputNumber 
                            style={{ width: '100%' }}
                            placeholder="Nhập USD" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="VND"
                            label="VND"
                        >
                            <InputNumber
                                style={{ width: '100%' }}
                                placeholder="Nhập VND"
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