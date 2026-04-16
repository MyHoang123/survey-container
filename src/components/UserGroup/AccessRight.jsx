import React, { useState, memo } from 'react';
import {
    SaveOutlined, AppstoreOutlined, MailOutlined, SettingOutlined
} from '@ant-design/icons';
import { Table, Checkbox, Button, Menu } from 'antd';
import { updateAccessRight } from './Service';
import classNames from "classnames/bind";
import styles from "./UserGroup.module.scss";
const cx = classNames.bind(styles);
const App = ({ AccessRights, handleClickRemoveAccessRight }) => {
    const [NewAccess, setNewAccess] = useState([]);
    const columns = [
        {
            title: 'Tên danh mục',
            dataIndex: 'NameMenu',
            key: 'ROWGUID',
            ellipsis: true,
            width: '50%'
        },
        {
            title: 'Xem',
            dataIndex: 'IsView',
            key: 'ROWGUID',
            align: 'center',
            ellipsis: true,
            render: (value, record) => (
                <Checkbox defaultChecked={value ?? false} onChange={(e) => handleChangeCheckBox(e, record, 'IsView')} />
            )
        },
        {
            title: 'Thêm',
            dataIndex: 'IsAddNew',
            key: 'ROWGUID',
            align: 'center',
            ellipsis: true,
            render: (value, record) => (
                <Checkbox defaultChecked={value ?? false} onChange={(e) => handleChangeCheckBox(e, record, 'IsAddNew')} />
            )
        },
        {
            title: 'Sửa',
            dataIndex: 'IsModify',
            align: 'center',
            key: 'ROWGUID',
            ellipsis: true,
            render: (value, record) => (
                <Checkbox defaultChecked={value ?? false} onChange={(e) => handleChangeCheckBox(e, record, 'IsModify')} />
            )
        },
        {
            title: 'Xóa',
            dataIndex: 'IsDelete',
            key: 'ROWGUID',
            align: 'center',
            ellipsis: true,
            render: (value, record) => (
                <Checkbox defaultChecked={value ?? false} onChange={(e) => handleChangeCheckBox(e, record, 'IsDelete')} />
            )
        },
    ];
     const items = [
    {
      key: 'sub1',
      label: 'Navigation One',
      icon: <MailOutlined />,
      children: [
        {
          key: 'g2',
          label: 'Item',
          type: 'group',
          children: [
            {
              key: '3',
              label: (
                <Checkbox
                //   checked={checkedKeys.includes('3')}
                //   onChange={(e) => handleCheck('3', e.target.checked)}
                >
                </Checkbox>
              ),
            },
            {
              key: '4',
              label: (
                <Checkbox
                //   checked={checkedKeys.includes('4')}
                //   onChange={(e) => handleCheck('4', e.target.checked)}
                >
                  Option 4
                </Checkbox>
              ),
            },
          ],
        },
      ],
    },
  ];
    const handleChangeCheckBox = (e, record, action) => {
        record[`${action}`] = e.target.checked ? 1 : 0
        setNewAccess(prev => {
            const exists = prev.some(item => item.IdMenu === record.IdMenu);
            if (exists) {
                return prev.map(item =>
                    item.IdMenu === record.IdMenu ? record : item
                );
            } else {
                return [...prev, record];
            }
        });

    }
    const handleClickSubmitAccRight = () => {
        if (NewAccess.length > 0) {
            updateAccessRight({ DataUpdate: NewAccess }).then((response) => {
                console.log(response)
            })
        }
        return
    }
    return (
        <div className={AccessRights.length > 0 ? cx('AccessRight_modal', 'open') : cx('AccessRight_modal')} onClick={handleClickRemoveAccessRight}>
            <div className={cx('AccessRight_Content')} onClick={(e) => e.stopPropagation()}>
                <h2>Phân quyền</h2>
                <Table rowKey="ROWGUID" className='Header_table' columns={columns} rowSelection={{
    type: 'checkbox',
  }} dataSource={AccessRights} pagination={false} />
                <div className={cx('AccessRight_fotter')}>
                    <Button onClick={handleClickSubmitAccRight} color="cyan" variant="outlined" icon={<SaveOutlined />}>Lưu</Button>
                </div>
                {/* <Menu
                    mode="inline"
                    items={items}
                /> */}
            </div>
        </div>
    );
};
export default memo(App);