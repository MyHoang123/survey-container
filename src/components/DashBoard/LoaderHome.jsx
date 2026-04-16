import React, { memo } from 'react';
import { Spin } from 'antd';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
function App({LoaderData}) {
    return (
        <div ref={LoaderData} className={cx('Modal_loader')}>
            <Spin size="large" />
        </div>
    );
}
export default memo(App);