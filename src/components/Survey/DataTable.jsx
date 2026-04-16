import { useState } from "react";
import {
    CheckOutlined,
    EyeOutlined,
    DeleteOutlined,
} from '@ant-design/icons';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
import { DatePicker, Layout, Select, theme, ConfigProvider, Tag, Table, Space, Button } from 'antd';
const { Content } = Layout;
const cx = classNames.bind(styles);
const data = [
    {
        Id: '1',
        ODRID: '#HD01',
        Time: '11:00 A.M',
        Type: 'Delivery',
        Name: 'Mỹ Hoàng',
        Status: 1,
        Item: ['product1.jpg','Classic Burger', 'Description Text'],
        Address: 'Thủ Đức, Thành Phố Hồ Chí Minh'

    },
    {
        Id: '2',
        ODRID: '#HD02',
        Time: '10:00 A.M',
        Type: 'Table',
        Name: 'Hoàng Mỹ',
        Status: 3,
        Item: ['product1.jpg','Classic Burger', 'Description Text'],
        Address: 'Thủ Đức, Thành Phố Hồ Chí Minh'

    },
    {
        Id: '3',
        ODRID: '#HD03',
        Time: '08:00 P.M',
        Type: 'Delivery',
        Name: 'Minh Hoàng',
        Status: 2,
        Item: ['product1.jpg','Classic Burger', 'Description Text'],
        Address: 'Thủ Đức, Thành Phố Hồ Chí Minh'

    },
    {
        Id: '4',
        ODRID: '#HD04',
        Time: '04:00 P.M',
        Type: 'Table',
        Name: 'Minh Thư',
        Status: 2,
        Item: ['product1.jpg','Classic Burger', 'Description Text'],
        Address: 'Thủ Đức, Thành Phố Hồ Chí Minh'

    },
];
function DataTable() {
    const {
        token: { borderRadiusLG },
    } = theme.useToken();
    const columns = [
        {
            title: 'OrderID',
            dataIndex: 'ODRID',
            width: 120,
            key: 'Id',
            sorter: (a, b) => a.name.length - b.name.length,
            ellipsis: true,
        },
        {
            title: 'Time',
            dataIndex: 'Time',
            key: 'Id',
            width: 135,
            sorter: (a, b) => a.age - b.age,
            ellipsis: true,
        },
        {
            title: 'Item',
            dataIndex: 'Item',
            key: 'Id',
            width: 200,
            sorter: (a, b) => a.age - b.age,
            ellipsis: true,
              render: (_, { Item }) => (
                    <div className={cx('Conatiner_item')}>
                        <img src={`/${Item[0]}`}/>
                        <div className={cx('Container_item_info')}>
                            <span>{Item[1]}</span>
                            <p>{Item[2]}</p>
                        </div>
                    </div>
            ),
        },
        {
            title: 'Table/Delivery',
            dataIndex: 'Type',
            key: 'Id',
            width: 150,
            sorter: (a, b) => a.address.length - b.address.length,
            ellipsis: true,
        },
        {
            title: 'Name',
            dataIndex: 'Name',
            key: 'Id',
            width: 200,
            sorter: (a, b) => a.address.length - b.address.length,
            ellipsis: true,
        },
        //   {
        //     title: 'Address',
        //     dataIndex: 'Address',
        //     key: 'Id',
        //     sorter: (a, b) => a.age - b.age,
        //     ellipsis: true,
        // },
        {
            title: 'Status',
            dataIndex: 'Status',
            key: 'Id',
            width: 125,
            sorter: (a, b) => a.address.length - b.address.length,
            ellipsis: true,
            render: (_, { Status }) => (
                <>
                    {
                        Status === 1 ? (
                            <Tag style={{ width: '70px', textAlign: 'center' }} color="magenta">Pending</Tag>
                        ) : Status === 2 ? (
                            <Tag style={{ width: '70px', textAlign: 'center' }} color="cyan">Preparing</Tag>
                        ) :
                            (
                                <Tag style={{ width: '70px', textAlign: 'center' }} color="gold">Delivered</Tag>
                            )
                    }
                </>
            ),
        },
        {
            title: 'Action',
            key: 'Id',
            width: 170,
            sorter: (a, b) => a.address.length - b.address.length,
            ellipsis: true,
            render: () => (
                <Space>
                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#e6f8f4',
                                    defaultColor: '#569486',
                                    defaultHoverBg: '#039a89',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Button style={{ border: 'none' }} icon={<EyeOutlined />} />
                    </ConfigProvider>
                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#fbfbe9',
                                    defaultColor: '#dfcc66',
                                    defaultHoverBg: '#e6d235',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Button style={{ border: 'none' }} icon={<CheckOutlined />} />
                    </ConfigProvider>
                    <ConfigProvider
                        theme={{
                            components: {
                                Button: {
                                    defaultBg: '#fceced',
                                    defaultColor: '#ae5f6c',
                                    defaultHoverBg: '#e83c4a',
                                    defaultHoverColor: '#fff'
                                },
                            },
                        }}
                    >
                        <Button style={{ border: 'none' }} icon={<DeleteOutlined />} />

                    </ConfigProvider>
                </Space>
            ),
        },
    ];
    return (
        <Content
            style={{
                borderRadius: borderRadiusLG,
            }}
        >
            <div className={cx('Dashboard_container')}>
                <div className={cx('Dashboard_container_header')}>
                    <span className={cx('Dashboard_container_header-title')}>Top Selling Item</span>
                    <div className={cx('Dashboard_container_header-filter')}>
                        <Select
                            className="my-custom-select"
                            placeholder="Monthly"
                            optionFilterProp="label"
                            // onChange={onChange}
                            // onSearch={onSearch}
                            options={[
                                {
                                    value: 'jack',
                                    label: 'Jack',
                                },
                                {
                                    value: 'lucy',
                                    label: 'Lucy',
                                },
                                {
                                    value: 'tom',
                                    label: 'Tom',
                                },
                            ]}
                        />
                    </div>
                </div>
                <div className={cx('Order_container_table')}>
                    <Table rowKey="Id" className='Header_table' columns={columns} dataSource={data} pagination={false} />
                </div>
                <div className={cx('Order_container_page')}>
                    <ConfigProvider
                        theme={{
                            components: {
                                Pagination: {
                                    colorBgContainer: '#fff',         // màu nền của nút
                                    colorPrimary: '#eb3c4e',          // màu chính (active)
                                    borderRadius: 6,                  // bo góc cho các nút
                                    colorPrimaryHover: '#eb3c4e',     // màu hover active
                                },
                            },
                        }}
                    >
                    </ConfigProvider>
                </div>
            </div>
        </Content>
    );
}

export default DataTable;