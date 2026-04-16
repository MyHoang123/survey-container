import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import Tesseract from "tesseract.js";
import { CloseOutlined, CaretRightOutlined, LoadingOutlined, RotateLeftOutlined, RotateRightOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
const cx = classNames.bind(styles);
export default function ScanContainer({ handleScanCntrNo, setIsScan }) {
    const webcamRef = useRef(null);
    const canvasRef = useRef(null);
    const scanBoxRef = useRef(null)
    const SelectedContainer = useRef([])
    const time = useRef(null)
    const [cameraReady, setCameraReady] = useState(false);
    const [scanning, setScanning] = useState(false);
    const [CntrNos, setCntrNos] = useState([]);
    const [LandsCape, setLandsCape] = useState(true);
    const videoConstraints = {
        facingMode: "environment"
    };
    // ISO 6346 check digit
    const checkDigit = (code) => {
        const map = {
            A: 10, B: 12, C: 13, D: 14, E: 15, F: 16, G: 17, H: 18,
            I: 19, J: 20, K: 21, L: 23, M: 24, N: 25, O: 26, P: 27,
            Q: 28, R: 29, S: 30, T: 31, U: 32, V: 34, W: 35, X: 36,
            Y: 37, Z: 38
        };

        let sum = 0;

        for (let i = 0; i < 10; i++) {
            let value = code[i];

            if (/[A-Z]/.test(value)) {
                value = map[value];
            } else {
                value = parseInt(value);
            }

            sum += value * Math.pow(2, i);
        }

        let result = sum % 11;
        if (result === 10) result = 0;

        return result === parseInt(code[10]);
    };
    const scanFrame = async () => {
        if (!webcamRef.current || scanning) return;

        const video = webcamRef.current.video;
        const scanRect = scanBoxRef.current.getBoundingClientRect();
        const videoRect = webcamRef.current.video.getBoundingClientRect();
        const scaleX = video.videoWidth / videoRect.width;
        const scaleY = video.videoHeight / videoRect.height;

        const scanX = (scanRect.left - videoRect.left) * scaleX;
        const scanY = (scanRect.top - videoRect.top) * scaleY;
        const scanW = scanRect.width * scaleX;
        const scanH = scanRect.height * scaleY;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        // const width = video.videoWidth;
        // const height = video.videoHeight;
        canvas.width = scanW;
        canvas.height = scanH;
        ctx.filter = "grayscale(100%) contrast(200%) brightness(120%)";
        ctx.drawImage(video, scanX, scanY, scanW, scanH, 0, 0, scanW, scanH);
        const image = canvas.toDataURL("image/jpeg");
        const {
            data: { text }
        } = await Tesseract.recognize(image, "eng", {
            tessedit_char_whitelist: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        });
        // const clean = text
        //     .trim()
        //     .replace(/\s+/g, " ");
        const clean = text
            .replace(/\n/g, " ")
            .replace(/\s+/g, " ")
            .replace(/[^A-Z0-9]/g, "")
            .toUpperCase();
        // handleScanCntrNo(clean)
        const matches = clean.match(/[A-Z]{4}\d{7}/g);
        if (matches) {
            matches.forEach((container) => {
                if (checkDigit(container)) {
                    setCntrNos((prev) => {
                        if (prev.includes(container)) return prev; // tránh trùng
                        const newArr = [...prev, container];
                        return newArr.slice(-3);
                    });
                }
            });
        }
    };
    const StarCountDow = (ScanInterval) => {
        let i = 10;
        const timer = setInterval(() => {
            if (time.current) {
                time.current.innerText = i;
            }
            i--;
            if (i < 0) {
                clearInterval(timer);
                clearInterval(ScanInterval);
                setScanning(false)
            }
        }, 1000);
    }
    const handleClickScan = () => {
        setScanning(true)
        const interval = setInterval(() => {
            scanFrame();
        }, 300);
        StarCountDow(interval)
    }
    const handleClickSelectCntrNo = (i) => {
        SelectedContainer.current.forEach((el) => {
            if (el) el.classList.remove(cx('active'));
        });
        SelectedContainer.current[i].classList.add(cx('active'))
        handleScanCntrNo(CntrNos[i])
    }
    return (
        <div className={cx('Scan_overlay')}>
            <div className={cx('Scan_container')}>
                <h1>O.C.R</h1>
                <span onClick={() => setIsScan(false)} className={cx('Scan_container_cancel')}><CloseOutlined /></span>
                <h3>Nhận diện số container bằng hình ảnh</h3>
                <div style={{ position: "relative", width: "100%" }}>
                    <Webcam
                        ref={webcamRef}
                        audio={false}
                        playsInline
                        onUserMedia={() => setCameraReady(true)}
                        screenshotFormat="image/jpeg"
                        videoConstraints={videoConstraints}
                        style={{ width: "100%" }}
                    />
                    {/* Scan frame */}
                    {cameraReady ? (
                        <div
                            ref={scanBoxRef}
                            style={LandsCape ? {
                                position: "absolute",
                                top: "30%",
                                left: "16%",
                                width: "70%",
                                height: "60px",
                                border: "3px solid #00ff88",
                                borderRadius: "10px"
                            } :
                                {
                                    position: "absolute",
                                    top: "5%",
                                    left: "40%",
                                    width: "100px",
                                    height: "85%",
                                    border: "3px solid #00ff88",
                                    borderRadius: "10px"
                                }
                            }
                        />
                    ) : null}
                    <canvas ref={canvasRef} style={{ display: "none" }} />
                </div>
                <div className={cx('Scan_container_btn--action')}>
                    {scanning ? (
                        <Button disabled type="primary" color="blue" variant="solid" >
                            Đang quét {<LoadingOutlined />} <span ref={time}></span>
                        </Button>
                    ) : (
                        <Button onClick={handleClickScan} className={cx('Scan_container_btn--action-item')} type="primary" color="blue" variant="solid" >
                            Bất đầu {<CaretRightOutlined />}
                        </Button>

                    )}
                </div>
                <div className={cx('Scan_container_list-CntrNo')}>
                    {
                        CntrNos.length > 0 ? (
                            CntrNos.map((CntrNo, i) => (
                                <span onClick={() => handleClickSelectCntrNo(i)} key={i} ref={(e) => SelectedContainer.current[i] = e} className={cx('Scan_container_list-CntrNo--item')}>{CntrNo}</span>
                            ))
                        ) : (
                            // <span className={cx('Scan_container_note')}>Không tìm thấy thông tin !</span>
                            null
                        )
                    }
                </div>
                {/* <div className={cx('Scan_container_btn')}>
                    <Button type="primary" color="blue" variant="solid" icon={<MobileOutlined />}>
                        Xoay
                    </Button>
                </div> */}
                <p><span className={cx('Scan_container_note')}>Chú ý : </span>Vui lòng di chuyển số container vào khung ảnh !</p>
            </div>
        </div>
    );
}