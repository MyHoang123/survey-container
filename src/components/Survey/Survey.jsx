import { useEffect, useMemo, useRef, useState } from 'react';

import { Button, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { getComID, getRepair, getTariffRepair, addNewContRepairDetail } from './Service'
import Swal from 'sweetalert2'
import UploadImage from './UploadImg';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
import { useNavigate } from 'react-router-dom';
const cx = classNames.bind(styles);
function SurveyComponent({ CNTRRepair, OprID }) {
    const [form] = Form.useForm();
    const navigate = useNavigate()
    const [ComID, setComID] = useState([])
    const [RepID, setRepID] = useState([])
    const [Tariff, setTariff] = useState([])
    const [WidthOption, setWidthOption] = useState([])
    const [IsAuto, setIsAuto] = useState(true)
    const [HoursOption, setHoursOption] = useState([])
    const [SizeOption, setSizeOption] = useState([])
    const [QtyOption, setQtyOption] = useState([])
    const [UnitOption, setUnitOption] = useState([])
    const values = Form.useWatch([], form);
    const compId = Form.useWatch('COMP_ID', form);
    const ComIDActive = useRef()
    const handleChangeComp = (value) => {
        form.resetFields(['REP_ID', 'WIDTH', 'QUANTITY', 'UNIT', 'PRICE', 'ID', 'Ratio', 'SIZE', 'HOURS']);
        setTariff([])
        setWidthOption([])
        setQtyOption([])
        setUnitOption([])
        getRepair(value).then((data) => {
            ComIDActive.current = value
            setRepID(data)
        })
    }
    const buildOptionAndSetValue = (field, tariff) => {
        const values = [
            ...new Set(
                tariff
                    .map(item => item[field])
                    .filter(v => v !== null && v !== undefined)
            )
        ];
        const currentValue = form.getFieldValue(field);
        if (values.length === 1 && (currentValue === undefined || currentValue === null)) {
            form.setFieldsValue({
                [field]: values[0]
            });
        }
        if (values.length > 1) {
            form.resetFields([field]);
        }
        return values.map(v => ({ [field]: v }));
    };
    const handleChangeRatio = (value) => {
        const basePrice = form.getFieldValue("PRICE_BASE");
        let PriceNew =
            value > 0 ? basePrice * (1 + value / 100) : basePrice;

        PriceNew = Number(PriceNew.toFixed(2));

        if (form.getFieldValue("PRICE") !== PriceNew) {
            form.setFieldsValue({
                PRICE: PriceNew
            });
        }
    };
    const handleChangeRep = (value) => {
        form.resetFields(['WIDTH', 'QUANTITY', 'UNIT', 'PRICE', 'ID', 'Ratio', 'SIZE', 'HOURS']);
        setTariff([])
        getTariffRepair(ComIDActive.current, value, OprID.current).then((data) => {
            // Chiều dài
            const WidthArr = buildOptionAndSetValue('WIDTH', data);
            // Số lượng
            const QtyArr = buildOptionAndSetValue('QUANTITY', data);
            // Đơn vị
            const UnitArr = buildOptionAndSetValue('UNIT', data);
            //Chiều rộng
            const SizeArr = buildOptionAndSetValue('SIZE', data);
            //Thời gian
            const HoursArr = buildOptionAndSetValue('HOURS', data);
            setHoursOption(HoursArr)
            setWidthOption(WidthArr);
            setSizeOption(SizeArr)
            setQtyOption(QtyArr);
            setUnitOption(UnitArr);
            setTariff(data);
        });

    }
    const handleSubmitSurvey = (value) => {
        const { Ratio, PRICE_BASE, ...Data } = value
        const payload = { ...Data, ROWGUID: CNTRRepair.current?.ROWGUID } //Thêm images sau
        addNewContRepairDetail(payload).then((response) => {
            if (response.message.Status === 'success') {
                Swal.fire({
                    title: "Thành công",
                    text: "Bạn có muốn tiếp tục giám định ?",
                    icon: "success",
                    showCancelButton: true,
                    confirmButtonColor: "#15d400",
                    cancelButtonColor: "rgb(0, 42, 255)",
                    confirmButtonText: "Hoàn thành",
                    cancelButtonText: "Tiếp tục"
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigate('/survey?step=3')
                    }
                    else {
                        form.resetFields();
                        setTariff([])
                        setWidthOption([])
                        setQtyOption([])
                        setUnitOption([])
                    }
                });
            }

        })
    }
    useEffect(() => {
        if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(CNTRRepair.current?.ROWGUID) && OprID.current) {
            getComID().then((data) => {
                setComID(data)
            })
        }
        else {
            navigate('/survey')
        }
    }, [])
    useEffect(() => {
        if (!IsAuto) return
        if (values) {
            const { PRICE, PRICE_BASE, Ratio, ...rest } = values
            if (PRICE != null && PRICE_BASE != null && PRICE !== PRICE_BASE) return;
            const TariffActive = Tariff.filter(item =>
                Object.entries(rest)
                    .filter(([key, value]) => {
                        return value !== null && value !== undefined;
                    })
                    .every(([key, value]) => item[key] === value)
            );
            if (TariffActive.length === 1) {
                form.setFieldsValue({
                    PRICE: TariffActive[0].PRICE,
                    PRICE_BASE: TariffActive[0].PRICE,
                    QUANTITY: TariffActive[0].QUANTITY,
                    SIZE: TariffActive[0].SIZE,
                    WIDTH: TariffActive[0].WIDTH,
                    UNIT: TariffActive[0].UNIT,
                    HOURS: TariffActive[0].HOURS,
                });
                //Reset option
                setWidthOption([]);
                setQtyOption([]);
                setHoursOption([]);
                setSizeOption([]);
                setUnitOption([]);
            }
        }
    }, [values, IsAuto]);
    return (
        <Form layout="vertical"
            form={form}
            onFinish={handleSubmitSurvey}
            title='Thông tin container'
            initialValues={{
                Ratio: 0
            }}>
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item
                        name="COMP_ID"
                        label="Vị trí"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng chọn hư hỏng !',
                            },
                        ]}
                    >
                        {IsAuto ? (
                            <Select
                                onChange={handleChangeComp}
                                allowClear
                                showSearch
                                placeholder="Chọn vị trí"
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {ComID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.COM_ID}>{value.COM_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập hư hỏng'
                                spellCheck={false}
                            />
                        )}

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
                        {IsAuto ? (
                            <Select
                                onChange={handleChangeRep}
                                allowClear
                                showSearch
                                disabled={!compId}
                                placeholder="Chọn phương án"
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {RepID.map((value) => (
                                    <Select.Option key={value.ROWGUID} value={value.REP_ID}>{value.REP_ID} - {value.Name}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập phương án'
                                spellCheck={false}
                            />
                        )}

                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={16}>
                <Col span={8}>
                    <Form.Item
                        name="WIDTH"
                        label="Chiều dài"
                    >
                        {IsAuto ? (
                            <Select
                                allowClear
                                showSearch
                                disabled={WidthOption.length > 1 && form.getFieldValue('REP_ID') ? false : true}
                                placeholder={WidthOption.length > 1 && form.getFieldValue('REP_ID') ? 'Chọn' : null}
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {WidthOption.map((value, i) => (
                                    <Select.Option key={i} value={value.WIDTH}>{value.WIDTH}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập chiều dài'
                                spellCheck={false}
                            />
                        )}
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item
                        name="SIZE"
                        label="Chiều rộng"
                    >
                        {IsAuto ? (
                            <Select
                                allowClear
                                showSearch
                                disabled={SizeOption.length > 1 && form.getFieldValue('WIDTH') && WidthOption.length > 1 || SizeOption.length > 1 && WidthOption.length < 1 ? false : true}
                                placeholder={SizeOption.length > 1 && form.getFieldValue('WIDTH') && WidthOption.length > 1 || SizeOption.length > 1 && WidthOption.length < 1 ? 'Chọn' : null}
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {SizeOption.map((value, i) => (
                                    <Select.Option key={i} value={value.SIZE}>{value.SIZE}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập chiều rộng'
                                spellCheck={false}
                            />
                        )}
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item
                        name="QUANTITY"
                        label="Số lượng"
                    >
                        {IsAuto ? (
                            <Select
                                allowClear
                                showSearch
                                disabled={QtyOption.length > 1 && form.getFieldValue('SIZE') && SizeOption.length > 1 || QtyOption.length > 1 && SizeOption.length < 1 ? false : true}
                                placeholder={QtyOption.length > 1 && form.getFieldValue('SIZE') && SizeOption.length > 1 || QtyOption.length > 1 && SizeOption.length < 1 ? 'Chọn' : null}
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {QtyOption.map((value, i) => (
                                    <Select.Option key={i} value={value.QUANTITY}>{value.QUANTITY}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập số lượng'
                                spellCheck={false}
                            />
                        )}
                    </Form.Item>
                </Col>

            </Row>
            <Row gutter={16}>
                <Col span={12}>
                    <Form.Item
                        name="HOURS"
                        label="Thời gian"
                    >
                        {IsAuto ? (
                            <Select
                                allowClear
                                showSearch
                                disabled={HoursOption.length > 1 && form.getFieldValue('QUANTITY') && QtyOption.length > 1 || HoursOption.length > 1 && QtyOption.length < 1 ? false : true}
                                placeholder={HoursOption.length > 1 && form.getFieldValue('QUANTITY') && QtyOption.length > 1 || HoursOption.length > 1 && QtyOption.length < 1 ? 'Chọn' : null}
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {HoursOption.map((value, i) => (
                                    <Select.Option key={i} value={value.HOURS}>{value.HOURS}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập thời gian'
                                spellCheck={false}
                            />
                        )}
                    </Form.Item>
                </Col>
                <Col span={12}>
                    <Form.Item
                        name="UNIT"
                        label="Đơn vị"
                    >
                        {IsAuto ? (
                            <Select
                                allowClear
                                showSearch
                                disabled={UnitOption.length > 1 && form.getFieldValue('HOURS') || UnitOption.length > 1 && HoursOption.length < 1 ? false : true}
                                placeholder={UnitOption.length > 1 && form.getFieldValue('HOURS') || UnitOption.length > 1 && HoursOption.length < 1 ? 'Chọn' : null}
                                filterOption={(input, option) =>
                                    option?.value?.toLowerCase().includes(input.toLowerCase()) ||
                                    option?.children?.toString().toLowerCase().includes(input.toLowerCase())
                                }>
                                {UnitOption.map((value, i) => (
                                    <Select.Option key={i} value={value.UNIT}>{value.UNIT}</Select.Option>
                                ))}
                            </Select>
                        ) : (
                            <Input
                                placeholder='Nhập đơn vị'
                                spellCheck={false}
                            />
                        )}
                    </Form.Item>
                </Col>

            </Row>
            <Row gutter={16}>
                <Col span={16}>
                    <Form.Item
                        name="PRICE"
                        label="Tiền cược"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng chọn biểu cước !',
                            },
                        ]}
                    >
                        <InputNumber
                            min={0}
                            disabled={IsAuto}
                            step={0.01}
                            style={{ width: '100%' }}
                            formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                        />
                    </Form.Item>
                    <Form.Item name="PRICE_BASE" hidden>
                        <InputNumber />
                    </Form.Item>
                </Col>
                <Col span={8}>
                    <Form.Item
                        name="Ratio"
                        label="Thu lệch"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng chọn giá trị trên lệch !',
                            },
                        ]}
                    >
                        <Select
                            onChange={handleChangeRatio}
                        >
                            <Select.Option value={0}>0%</Select.Option>
                            <Select.Option value={5}>5%</Select.Option>
                            <Select.Option value={10}>10%</Select.Option>
                            <Select.Option value={15}>15%</Select.Option>
                            <Select.Option value={20}>20%</Select.Option>
                            <Select.Option value={25}>25%</Select.Option>
                            <Select.Option value={30}>30%</Select.Option>
                        </Select>
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={16}>
                <Col span={24}>
                    <Form.Item
                        name="NOTE"
                        label="Ghi chú"
                    >
                        <Input
                            placeholder='Ghi chú'
                            spellCheck={false}
                        />
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={16} justify="space-between">
                <Col span={24}>
                    <Form.Item
                        name="Image"
                        label="Hình ảnh hư hỏng"
                    >
                        <UploadImage />
                    </Form.Item>
                </Col>
            </Row>
            <Button className={cx('btn_submit_survey')} htmlType='submit' type="primary">Giám định</Button>
            {IsAuto ? (
                <Button className={cx('btn_danger')} onClick={() => setIsAuto(false)} color="danger" variant="solid">Nhập tay</Button>
            ) : (
                <Button className={cx('btn_danger')} onClick={() => setIsAuto(true)} color="danger" variant="outlined">Hủy</Button>
            )}
        </Form>


    );
}

export default SurveyComponent;