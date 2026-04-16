import React, { useState, memo } from 'react';
import {
    PlusCircleOutlined,
} from '@ant-design/icons';
import { Button, Col, DatePicker, Drawer, Form, Input, Row, Select, Space } from 'antd';

const App = ({ ModalAddNew, handleCloseModalAddNew, handleSubMitAddNew, IsModify, handleSubMiUpdate, TariffGroup }) => {
    return (
        <Drawer
            title={!IsModify ? 'Thêm hãng tàu' : 'Sửa hãng tàu'}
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
                    {/* <Button onClick={handleCloseModalAddNew} color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>Thêm mới</Button> */}
                </Space>
            }
        >
            <Form layout="vertical" onFinish={!IsModify ? handleSubMitAddNew : (e) => handleSubMiUpdate(e, IsModify)}
                initialValues={{
                    CreateBy: localStorage.getItem('FullName') ? JSON.parse(localStorage.getItem('FullName')) : null,
                    CreateTime: new Date().toISOString().split("T")[0]
                }}>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="OprID"
                            label="Mã hãng tàu"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập mã hãng tàu !' }] : null}
                        >
                            <Input placeholder="Nhập mã hãng tàu" />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="Name"
                            label="Tên hãng tàu"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập tên hãng tàu !' }] : null}
                        >
                            <Input placeholder="Nhập tên hãng tàu" />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            name="IdTariffGroup"
                            label="Nhóm biểu cước"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn nhóm biểu cước !' }] : null}
                        >
                            <Select placeholder="Chọn nhóm biểu cước">
                                {TariffGroup.map((value) => (
                                    <Select.Option key={value.ID} value={value.ID}>{value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            name="CreateBy"
                            label={!IsModify ? "Người tạo" : "Người sửa"}
                        // rules={[{ required: true, message: 'Please enter url' }]}
                        >
                            <Input
                                style={{ width: '100%' }}
                                disabled

                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="CreateTime"
                            label={!IsModify ? "Thời gian tạo" : "Thời gian sửa"}
                        >
                            <Input
                                disabled
                            />
                        </Form.Item>
                    </Col>
                </Row>
                <div style={{ textAlign: 'right' }}>
                    <Button htmlType='submit' color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>{!IsModify ? 'Thêm mới' : 'Lưu'}</Button>
                </div>
            </Form>
        </Drawer>
    );
};
export default memo(App);