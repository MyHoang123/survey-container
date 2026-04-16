import React, { useState, memo, useRef } from 'react';
import {
    PlusCircleOutlined,
    FileExcelOutlined
} from '@ant-design/icons';
import { getComID, getRepID } from "./Service";

import ExcelJS from 'exceljs';
import classNames from "classnames/bind";
import styles from "./Tariff.module.scss";
const cx = classNames.bind(styles);
import { Button, Col, InputNumber, Drawer, Form, Input, Row, Select, Space } from 'antd';
import { useEffect } from 'react';
const App = ({ ModalAddNew, handleCloseModalAddNew, setTariff, setExcelStatus, TariffGroup, handleSubMitAddNew, handleSubMiUpdate, IsModify }) => {
    const [ComID, setComID] = useState([]);
    const [RepID, setRepID] = useState([]);
    const InputExcel = useRef()
    const handleClickOpenFileExcel = () => {
        InputExcel.current?.click()
    }
    function toNumeric(value) {
        if (value === null || value === undefined || value === '') return null;

        // Nếu Excel trả về number thì giữ nguyên
        if (typeof value === 'number') {
            return Number(value.toFixed(2));
        }

        // Nếu là string → làm sạch
        let cleaned = value.toString().trim();

        // bỏ dấu phẩy ngăn cách hàng nghìn
        cleaned = cleaned.replace(/,/g, '');

        const num = Number(cleaned);

        if (isNaN(num)) return null;

        return Number(num.toFixed(2));
    }
    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = async (event) => {
            const buffer = event.target.result;
            const workbook = new ExcelJS.Workbook();
            await workbook.xlsx.load(buffer);
            const worksheet = workbook.getWorksheet(1); // sheet đầu tiên
            const rows = [];
            worksheet.eachRow((row, rowIndex) => {
                if (rowIndex === 1) return; // bỏ header
                rows.push({
                    COMP_ID: row.getCell(1).value,
                    REP_ID: row.getCell(2).value,
                    LOC_ID: row.getCell(3).value,
                    WIDTH: row.getCell(4).value,
                    SIZE: row.getCell(5).value,
                    Cac: row.getCell(6).value,
                    UNIT: row.getCell(7).value,
                    HOURS: toNumeric(row.getCell(8).value),
                    ManHours: toNumeric(row.getCell(8).value),
                    Lbc: toNumeric(row.getCell(9).value),
                    MATE_USD: toNumeric(row.getCell(10).value),
                    PRICE: row.getCell(11).value?.result ?? row.getCell(11).value,
                    Amount: row.getCell(11).value?.result ?? row.getCell(11).value,
                    Description: row.getCell(12).value,
                });
            });
            setExcelStatus(true)
            setTariff(rows)
            console.log(rows)
        };
        reader.readAsArrayBuffer(file);
    };
    useEffect(() => {
        getComID().then((data) => {
            setComID(data.data)
        })
        getRepID().then((data) => {
            setRepID(data.data)
        })
    }, [])
    return (
        <Drawer
            title={!IsModify ? 'Thêm cước' : 'Sửa biểu cước'}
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
                    <Col span={24}>
                        <Form.Item
                            name="IdGroup"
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
                            name="COMP_ID"
                            label="COMP_ID"
                            allowClear
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn COMP_ID' }] : null}
                        >
                            <Select placeholder="Chọn vị trí hư hỏng"
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {ComID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.COM_ID}>{value.COM_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="Cac"
                            label="Cac"
                        >
                            <Input placeholder='Nhập Cac' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="REP_ID"
                            label="REP_ID"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng chọn REP_ID' }] : null}
                        >
                            <Select placeholder="Chọn phương án"
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {RepID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.REP_ID}>{value.REP_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="SIZE"
                            label="SIZE"
                        >
                            <Input placeholder='Nhập SIZE' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="ManHours"
                            label="ManHours"
                        >
                            <InputNumber style={{ width: '100%' }} placeholder='Nhập ManHours' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="Lbc"
                            label="Lbc"
                        >
                            <InputNumber min={1} style={{ width: '100%' }} placeholder='Nhập Lbc' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="UNIT"
                            label="UNIT"

                        >
                            <Input placeholder='Nhập QUANTITY' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="HOURS"
                            label="HOURS"
                        >
                            <InputNumber min={0} step={0.5} style={{ width: '100%' }} placeholder='Nhập HOURS' />
                        </Form.Item>
                    </Col>

                    <Col span={12}>
                        <Form.Item
                            name="MATE_USD"
                            label="MATE_USD"
                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                placeholder='Nhập MATE_USD'
                                style={{ width: '100%' }}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="MATE_VND"
                            label="MATE_VND"

                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                placeholder='Nhập MATE_VND'
                                style={{ width: '100%' }}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="PRICE"
                            label="Thu Cược"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập Thu cược' }] : null}
                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                style={{ width: '100%' }}
                                placeholder='Nhập thu cược'
                                formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            name="Amount"
                            label="Thu Cược"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập Thu cược' }] : null}
                        >
                            <InputNumber
                                min={0}
                                step={0.01}
                                style={{ width: '100%' }}
                                placeholder='Nhập thu cược'
                            />
                        </Form.Item>
                    </Col>
                       <Col span={24}>
                        <Form.Item
                            name="Description"
                            label="Description"
                            rules={!IsModify ? [{ required: true, message: 'Vui lòng nhập Thu cược' }] : null}
                        >
                            <Input
                                min={0}
                                step={0.01}
                                style={{ width: '100%' }}
                                placeholder='Nhập thu cược'
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col span={24}>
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
                <div className={cx('btn_container')}>
                    <input ref={InputExcel} type='file' accept='.xlsx' style={{ display: 'none' }} onChange={(e) => handleUpload(e)} />
                    {!IsModify ? (
                        <Button onClick={handleClickOpenFileExcel} color="green" variant="outlined" icon={<FileExcelOutlined />}>Excel</Button>
                    ) : null}
                    <Button htmlType='submit' color="cyan" variant="outlined" icon={<PlusCircleOutlined />}>{!IsModify ? 'Thêm mới' : 'Lưu'}</Button>
                </div>
            </Form>
        </Drawer>
    );
};
export default memo(App);