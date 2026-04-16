import { useEffect, useMemo, useRef, useState } from 'react';

import { Button, Col, Form, Input, InputNumber, Row, Select } from 'antd';
import { getComID, getRepair, getTariffRepair, addNewContRepairDetail } from './Service'
import Swal from 'sweetalert2'
import UploadImage from './Upload';
import Camera from "./Camera";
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
    const [IsCamera, setIsCamera] = useState(false)
    const [Accept, setAccept] = useState({ WIDTH: true, HEIGHT: true, QTY: true })
    const [IsAuto, setIsAuto] = useState(true)
    const [HoursOption, setHoursOption] = useState([])
    const [QtyOption, setQtyOption] = useState([])
    const [UnitOption, setUnitOption] = useState([])
    const compId = Form.useWatch('COMP_ID', form)
    const ComIDActive = useRef()
    const values = Form.useWatch([], form)
    const handleChangeComp = (value) => {
        form.resetFields(['REP_ID', 'WIDTH', 'QUANTITY', 'UNIT', 'PRICE', 'HEIGHT', 'Amount', 'ID', 'Ratio', 'SIZE', 'HOURS'])
        setTariff([])
        setQtyOption([])
        setUnitOption([])
        setAccept({ WIDTH: true, HEIGHT: true, QTY: true })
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

    const rulesCalTariffRepair = (tariff, Unit) => {
        const fromData = form.getFieldsValue(['WIDTH', 'HEIGHT', 'QUANTITY', 'UNIT', 'Ratio'])
        let Cac = null
        if (Unit.toUpperCase() === 'CM') {
            Cac = fromData.WIDTH
        }
        else if (Unit.toUpperCase() === 'SQCM') {
            Cac = fromData.WIDTH * fromData.HEIGHT
        }
        else if (Unit.toUpperCase() === 'PIECE' || Unit.toUpperCase() === 'UNIT') {
            Cac = fromData.QUANTITY
        }
        const tariffCal = tariff.filter((val) => val.UNIT === fromData.UNIT)
        if (tariffCal.length >= 1) {
            const Total = calculateTariff(Cac, tariffCal)
            if (Total.length > 0) {
                const Result = Total.reduce((acc, item) => {
                    acc.totalAmount += item.Amount || 0;
                    acc.totalHours += item.Hours || 0;
                    return acc;
                }, {
                    totalAmount: 0,
                    totalHours: 0
                });
                let newAmount = fromData.Ratio > 0 ? Result.totalAmount * (1 + fromData.Ratio / 100) : Result.totalAmount;
                form.setFieldsValue({ Amount: Result.totalAmount, PRICE: Number(newAmount.toFixed(2)), HOURS: Number(Result.totalHours.toFixed(2)) })
            }
            else {
                alert('Không tìm thấy thông tin cước !')
            }
        }
    }
    function calculateTariff(size, records) {
        if (!records || records.length === 0) return { Amount: 0, Hours: 0 };
        // detect auto
        const Result = []
        let newSize = size
        //Check SzPT
        const szPTRecord = records.filter(r =>
            r.SIZE?.charAt(0) === CNTRRepair.current.SZTP.charAt(0)
        )
            .map(r => ({
                ID: r.ID,
                Cac: r.Cac,
                Amount: r.Amount,
                SIZE: r.SIZE,
                Hours: r.ManHours,
                IsAdditional: r.IsAdditional
            }))
        // tách full
        const full = records.filter(r =>
            r.Description?.toLowerCase().includes("full")
        )
            .map(r => ({
                ID: r.ID,
                Cac: r.Cac,
                Amount: r.Amount,
                SIZE: r.SIZE,
                Hours: r.ManHours
            }))
        //Nếu chiều dài bằng full thì gán vào fullSize
        if (full.length > 0) {
            for (let t of full) {
                if (t.SIZE && t.SIZE.charAt(0) !== CNTRRepair.current.SZTP.charAt(0)) continue
                if (size >= t.Cac) {
                    let limit = 1000
                    //Reset sau khi tìm ra full
                    while (newSize >= t.Cac && limit-- > 0) {
                        Result.push({ Amount: t.Amount, ID: t.ID, Hours: t.Hours })
                        newSize = newSize - t.Cac
                    }
                }
            }
        }
        const additionals = records.filter((v) => v.IsAdditional !== null)
            .map(r => ({
                ID: r.ID,
                IdAdd: r.IsAdditional,
                size: r.Cac,
                Amount: r.Amount,
                SzPT: r.SIZE,
                Hours: r.ManHours
            }))
            .sort((a, b) => a.size - b.size);
        const baseRecords = szPTRecord.length > 0 ? szPTRecord : records
            .filter(r => !r.IsAdditional && !r.Description?.toLowerCase().includes("full"))
            .map(r => ({
                ID: r.ID,
                size: r.Cac,
                Amount: r.Amount,
                SzPT: r.SIZE,
                Hours: r.ManHours
            }))
            .sort((a, b) => a.size - b.size);
        const tiers = baseRecords;
        if (tiers.length === 0 && Result.length === 0) {
            return []
        }
        let limit = 1000
        const maxTier = tiers[tiers.length - 1];
        while (newSize > 0 && limit-- > 0) {
            if (newSize > maxTier.size) {
                if (Result.length === 0) {
                    Result.push({ Amount: maxTier.Amount, ID: maxTier.ID, Hours: maxTier.Hours })
                    newSize = newSize - maxTier.size
                }
                else {
                    const checkAdd = additionals.filter((v) => v.IdAdd === Result[0].ID).sort((a, b) => a.size - b.size);
                    if (checkAdd.length > 0) {
                        const maxAdd = checkAdd[checkAdd.length - 1];
                        let limit = 1000
                        while (newSize > 0 && limit-- > 0) {
                            if (newSize > maxAdd.size) {
                                Result.push({ Amount: maxAdd.Amount, ID: maxAdd.ID, Hours: maxAdd.Hours })
                                newSize = newSize - maxAdd.size
                            }
                            if (newSize <= maxAdd.size) {
                                for (let t of checkAdd) {
                                    if (newSize <= t.size && newSize > 0) {
                                        Result.push({ Amount: t.Amount, ID: t.ID, Hours: t.Hours })
                                        newSize = newSize - t.size
                                    }
                                }
                            }
                        }
                    }
                    else {
                        Result.push({ Amount: maxTier.Amount, ID: maxTier.ID, Hours: maxTier.Hours })
                        newSize = newSize - maxTier.size
                    }
                }
            }
            if (newSize <= maxTier.size) {
                if (Result.length === 0) {
                    for (let t of baseRecords) {
                        if (newSize <= t.size && newSize > 0) {
                            Result.push({ Amount: t.Amount, ID: t.ID, Hours: t.Hours })
                            newSize = newSize - t.size
                        }
                    }
                }
                else {
                    const checkAdd = additionals.filter((v) => v.IdAdd === Result[0].ID).sort((a, b) => a.size - b.size);
                    if (checkAdd.length > 0) {
                        const maxAdd = checkAdd[checkAdd.length - 1];
                        let limit = 1000
                        while (newSize > 0 && limit-- > 0) {
                            if (newSize > maxAdd.size) {
                                Result.push({ Amount: maxAdd.Amount, ID: maxAdd.ID, Hours: maxAdd.Hours })
                                newSize = newSize - maxAdd.size
                            }
                            if (newSize <= maxAdd.size) {
                                for (let t of checkAdd) {
                                    if (newSize <= t.size && newSize > 0) {
                                        Result.push({ Amount: t.Amount, ID: t.ID, Hours: t.Hours })
                                        newSize = newSize - t.size
                                    }
                                }
                            }
                        }
                    }
                    else {
                        for (let t of baseRecords) {
                            if (newSize <= t.size && newSize > 0) {
                                Result.push({ Amount: t.Amount, ID: t.ID, Hours: t.Hours })
                                newSize = newSize - t.size
                            }
                        }
                    }
                }
            }
        }
        if (newSize > 0) {
            return []
        }
        return Result
    }

    const handleChangeUnit = (e) => {
        form.resetFields(['WIDTH', 'HEIGHT', 'QUANTITY', 'PRICE', 'Amount', 'ID', 'Ratio', 'SIZE', 'HOURS']);
        if (!e) return
        if (e.toUpperCase() === 'PIECE' || e.toUpperCase() === 'UNIT') {
            setAccept({ WIDTH: true, HEIGHT: true, QTY: false })
        }
        else if (e.toUpperCase() === 'CM') {
            setAccept({ WIDTH: false, HEIGHT: true, QTY: true })
        }
        else if (e.toUpperCase() === 'SQCM') {
            setAccept({ WIDTH: false, HEIGHT: false, QTY: true })
        }
        else {
            alert('Không tìm thấy thông tin cước !')
        }
    }
    const handleChangeRep = (value) => {
        form.resetFields(['WIDTH', 'HEIGHT', 'QUANTITY', 'UNIT', 'PRICE', 'Amount', 'ID', 'Ratio', 'SIZE', 'HOURS']);
        setAccept({ WIDTH: true, HEIGHT: true, QTY: true })
        setTariff([])
        getTariffRepair(ComIDActive.current, value, OprID.current).then((data) => {
            const UnitArr = buildOptionAndSetValue('UNIT', data);
            setUnitOption(UnitArr);
            setTariff(data);
            if (UnitArr.length >= 1) {
                form.setFieldsValue({ UNIT: UnitArr[0].UNIT })
                handleChangeUnit(UnitArr[0].UNIT)
            }
        });

    }
    const handleSubmitSurvey = (value) => {
        const payload = { ...value, ROWGUID: CNTRRepair.current?.ROWGUID }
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
        if (!IsAuto || !values) return;

        const { HEIGHT, WIDTH, QUANTITY, UNIT } = values;

        const isValid =
            UNIT?.toUpperCase() === 'CM' && WIDTH ||
            UNIT?.toUpperCase() === 'SQCM' && WIDTH && HEIGHT ||
            UNIT?.toUpperCase() === 'UNIT' && QUANTITY ||
            UNIT?.toUpperCase() === 'PIECE' && QUANTITY;

        if (!isValid) {
            form.resetFields(['PRICE', 'Amount', 'HOURS']);
            return
        };
        const time = setTimeout(() => {
            rulesCalTariffRepair(Tariff, UNIT);
        }, 500);

        return () => clearTimeout(time);
    }, [values, IsAuto, Tariff]);
    return (
        <Form layout="vertical"
            form={form}
            onFinish={handleSubmitSurvey}
            title='Thông tin container'
            initialValues={{
                Ratio: 0
            }}>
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
                        name="COMP_ID"
                        label="Mã hư hỏng"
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
                                style={{ textTransform: 'uppercase' }}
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
                                style={{ textTransform: 'uppercase' }}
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
                            <InputNumber
                                //  onBlur={() => rulesCalTariffRepair(Tariff)} 
                                disabled={Accept.WIDTH} suffix="CM" style={{ width: '100%' }} />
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
                        name="HEIGHT"
                        label="Chiều rộng"
                    >
                        {IsAuto ? (
                            <InputNumber disabled={Accept.HEIGHT} suffix="CM" style={{ width: '100%' }} />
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
                            <InputNumber
                                //  onBlur={() => rulesCalTariffRepair(Tariff)}
                                disabled={Accept.QTY} style={{ width: '100%' }} />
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
                                onChange={handleChangeUnit}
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
                    <Form.Item name="Amount" hidden>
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
                        >
                            <Select.Option value={0}>0%</Select.Option>
                            <Select.Option value={5}>5%</Select.Option>
                            <Select.Option value={10}>10%</Select.Option>
                            <Select.Option value={15}>15%</Select.Option>
                            <Select.Option value={20}>20%</Select.Option>
                            <Select.Option value={25}>25%</Select.Option>
                            <Select.Option value={30}>30%</Select.Option>
                            <Select.Option value={35}>35%</Select.Option>
                            <Select.Option value={40}>40%</Select.Option>
                            <Select.Option value={45}>45%</Select.Option>
                            <Select.Option value={50}>50%</Select.Option>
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
                        <UploadImage setIsCamera={setIsCamera} />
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