import React, { useRef, useState, useEffect } from "react";
import {
    CloseOutlined,
    CameraOutlined,
    DeleteOutlined,
    CheckCircleOutlined
} from '@ant-design/icons';
import { Button, Image, message } from 'antd';
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";

const cx = classNames.bind(styles);

export default function Camera({ setIsCamera, onCaptureDone }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [cameraReady, setCameraReady] = useState(false);
    const [images, setImages] = useState([]);
    const [stream, setStream] = useState(null);

    // 🎥 mở camera
    const openCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" },
                audio: false
            });

            videoRef.current.srcObject = mediaStream;
            setStream(mediaStream);
            setCameraReady(true);
        } catch (err) {
            console.log(err);
            message.error("Không mở được camera!");
        }
    };

    // 🛑 tắt camera khi đóng
    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    };

    useEffect(() => {
        openCamera();

        return () => {
            stopCamera();
        };
    }, []);

    // 📸 chụp ảnh
    const handleCapture = () => {
        if (images.length >= 5) {
            message.warning("Chỉ được chụp tối đa 5 ảnh!");
            return;
        }

        const video = videoRef.current;
        const canvas = canvasRef.current;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        const imageSrc = canvas.toDataURL("image/jpeg");

        setImages(prev => [...prev, imageSrc]);
    };

    // ❌ xoá ảnh
    const handleRemove = (index) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleDone = () => {
        onCaptureDone(images);
        stopCamera();
        setIsCamera(false);
    };

    return (
        <div className={cx('Scan_overlay')}>
            <div className={cx('Scan_container')}>
                <h1>Chụp Ảnh</h1>

                {images.length > 0 ? (
                    <span
                        onClick={handleDone}
                        className={cx('Scan_container_cancel')}
                        style={{ color: '#02e302' }}
                    >
                        <CheckCircleOutlined />
                    </span>
                ) : (
                    <span
                        onClick={() => {
                            stopCamera();
                            setIsCamera(false);
                        }}
                        className={cx('Scan_container_cancel')}
                    >
                        <CloseOutlined />
                    </span>
                )}

                {/* 🎥 Video camera */}
                <div style={{ position: "relative", width: "100%" }}>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        style={{ width: "100%" }}
                    />

                    {cameraReady && (
                        <div className={cx('camera-focus')}>
                            <span></span>
                        </div>
                    )}
                </div>

                {/* canvas ẩn */}
                <canvas ref={canvasRef} style={{ display: "none" }} />

                {/* Nút chụp */}
                <div className={cx('Scan_container_btn--action')}>
                    {cameraReady && (
                        <Button
                            onClick={handleCapture}
                            className={cx('Scan_container_btn--action-item')}
                            type="primary"
                        >
                            Chụp <CameraOutlined />
                        </Button>
                    )}
                </div>

                {/* Danh sách ảnh */}
                <div className={cx('Scan_container_list-CntrNo')}>
                    {images.map((img, index) => (
                        <div key={index} className={cx('image-item')}>
                            <Image
                                src={img}
                                width={65}
                                height={65}
                                style={{ objectFit: 'cover' }}
                            />
                            <Button
                                danger
                                size="small"
                                icon={<DeleteOutlined />}
                                onClick={() => handleRemove(index)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}