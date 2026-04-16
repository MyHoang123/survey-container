import React, { useState, memo } from 'react';
import {
    SettingOutlined
} from '@ant-design/icons';
import { Button, Drawer, Form, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
const App = ({ ShowSideBar, handleClickCloseSideBar }) => {
    const navigate = useNavigate()
    const hancleClickSurvey = () => {
       navigate('/survey')
    }
    return (
        <Drawer
            width={320}
            open={ShowSideBar}
            onClose={handleClickCloseSideBar}
            placement="left"
            styles={{
                body: {
                    paddingBottom: 80,
                },
            }}
        >
            <div style={{ textAlign: 'center' }}>
                <Button onClick={hancleClickSurvey} color="cyan" variant="outlined" icon={<SettingOutlined />}>Giám định container</Button>
            </div>
        </Drawer>
    );
};
export default memo(App);