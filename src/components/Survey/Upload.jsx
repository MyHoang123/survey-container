import { Upload, Dropdown } from "antd";
import classNames from "classnames/bind";
import styles from "./Dashboard.module.scss";
import { useRef } from "react";
const cx = classNames.bind(styles);

export default function UploadImage({ value = [], onChange, setIsCamera }) {
  const fileInputRef = useRef(null);
  const fileList = value.map((img, index) => ({
    uid: index.toString(),
    name: `image_${index}.jpg`,
    status: 'done',
    url: img // base64
  }));

  const handleRemove = (file) => {
    const newArr = value.filter((_, i) => i.toString() !== file.uid);
    onChange(newArr);
  };
  const handleOpenFile = () => {
    fileInputRef.current.click();
  };
  const handleCamera = () => {
    setIsCamera(true)
  }
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    // 🚫 nếu vượt quá 5
    if (value.length + files.length > 5) {
      alert("Chỉ được tải tối đa 5 ảnh!");
      return;
    }
    const readers = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then(base64Images => {
      onChange([...value, ...base64Images]);
    });
  };
  const items = [
    {
      key: "camera",
      label: "📷 Chụp ảnh",
    },
    {
      key: "upload",
      label: "📁 Tải từ máy",
    },
  ];
  const handleMenuClick = ({ key }) => {
    if (key === "camera") handleCamera();
    if (key === "upload") handleOpenFile();
  };
  return (
    <>
      <Upload
        listType="picture-card"
        fileList={fileList}
        onRemove={handleRemove}
        beforeUpload={() => false}
        openFileDialogOnClick={false}
        showUploadList={{
          showPreviewIcon: false, // 👈 tắt preview
          showRemoveIcon: true
        }}

      >
        {value.length < 5 && null}
        <div className={cx('Upload_title')}>
          <Dropdown
            menu={{
              items,
              onClick: handleMenuClick,
            }}
          >
            <a>Chụp Ảnh</a>
          </Dropdown>
        </div>
      </Upload>
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </>

  );
}