import React, { useState } from "react";
import { Upload, Image } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { resizeAndCompressImage } from "./Service";

const UploadImage = ({ value = [], onChange }) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [fileList, setFileList] = useState([]);

const handleChange = async ({ fileList }) => {
  setFileList(fileList);

  const base64Arr = await Promise.all(
    fileList.map(file =>
      resizeAndCompressImage(file.originFileObj)
    )
  );

  onChange?.(base64Arr); // 🔥 Form sẽ nhận mảng base64
};

  const handlePreview = async (file) => {
    if (!file.url && !file.preview && file.originFileObj) {
      file.preview = await resizeAndCompressImage(file.originFileObj);
    }

    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
  };

  return (
    <>
      <Upload
        listType="picture-card"
        fileList={fileList}
        multiple
        maxCount={5}
        beforeUpload={() => false}
        onChange={handleChange}
        onPreview={handlePreview}
        accept="image/*"
      >
        {fileList.length >= 5 ? null : (
          <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Tải ảnh</div>
          </div>
        )}
      </Upload>

      <Image
        style={{ display: "none" }}
        preview={{
          visible: previewOpen,
          onVisibleChange: setPreviewOpen,
        }}
        src={previewImage}
      />
    </>
  );
};

export default UploadImage;