import { useEffect, useState } from "react";

import { DownloadOutlined } from '@ant-design/icons';
import classNames from "classnames/bind";
import styles from "./Dowload.module.scss";
const cx = classNames.bind(styles);

function InstallPWAButton() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault(); // chặn popup mặc định
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const installApp = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt(); // hiện popup cài đặt
    const choice = await deferredPrompt.userChoice;

    if (choice.outcome === "accepted") {
      console.log("User accepted install");
    }

    setDeferredPrompt(null);
  };

  if (!deferredPrompt) return null;

  return (

    <div className={cx('Dowload')}>
      <div className={cx('Dowload_container')}>
        <button onClick={installApp}>
          <span className={cx('Dowload_container-title')}>Tải xuống</span>
          <DownloadOutlined />
        </button>
      </div>
    </div>
  );
}

export default InstallPWAButton;