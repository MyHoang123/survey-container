import api from './api';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export function getStatistic(Date) {
  return api.post('/defc9d3abbeba4eef5865829848a6a39/2c802b5a6ab183351fe92b3947f4ac70', {action: 'view', act: 'loadData', Date});
}

export function getHistory(Id) {
  return api.post('/defc9d3abbeba4eef5865829848a6a39/2c802b5a6ab183351fe92b3947f4ac70', {action: 'view', act: 'loadHis', Id});
}

export function getDetailInv(Id) {
  return api.post('/defc9d3abbeba4eef5865829848a6a39/2c802b5a6ab183351fe92b3947f4ac70', {action: 'detail-eir', act: 'eir', Id});
}
const headerMapExport = {
    'STT': 'STT',
    'Mã đơn hàng': 'booking_no',
    'Tổng nhận': 'amount',
    'Tổng hoàn': 'refund_amount',
    'Mã FT Code': 'pg_issuer_txn_reference',
    'Thời gian thanh toán': 'pg_paytime',
    'Nội dung thanh toán': 'pg_order_info',
    'Số thẻ thanh toán': 'pg_card_number',
    'Tên chủ thẻ thanh toán': 'pg_card_holder_name',
    'Trạng thái': 'status',
};
export function exportExcel(dataSource,formDate,toDate) {
    return new Promise(async (resolve, reject) => {
        try {
            console.log(formDate)
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');
        // Gộp các ô từ K1 đến P1
        worksheet.mergeCells('G1:J1');
        worksheet.mergeCells('A2:J2');
        worksheet.mergeCells('A3:J3');
        worksheet.getRow(1).height = 65;
        // Set nội dung & căn giữa trong ô K1
        const mergedCell = worksheet.getCell('J1');
        mergedCell.value = 'Add: Đường Đặng Thanh Hiếu, Phường Long Trường, TP.HCM \n Tel: 028 37315050 ; Fax: 028 37315051'
        mergedCell.alignment = { wrapText: true, horizontal: 'right', vertical: 'middle' };
        mergedCell.font = { name: 'Arial', size: 9 };
        // Set nội dung & căn giữa trong ô A2
        const mergedCellTitle = worksheet.getCell('A2');
        mergedCellTitle.value = 'Báo cáo doanh thu chuyển khoản QR'
        mergedCellTitle.alignment = { horizontal: 'center', vertical: 'middle' };
        mergedCellTitle.font = { bold: true, name: 'Arial', size: 18 };
        // Set nội dung & căn giữa trong ô A3
        const mergedCellDescip = worksheet.getCell('A3');
        mergedCellDescip.value = `Từ ngày ${formDate.format('DD/MM/YYYY')} đến ngày ${toDate.format('DD/MM/YYYY')}`
        mergedCellDescip.alignment = { horizontal: 'center', vertical: 'middle' };
        mergedCellDescip.font = { italic: true, name: 'Arial', size: 10 };
        // Thêm ảnh
        const imageResponse = await fetch('/assets/dist/logoITC.png');
        const imageBuffer = await imageResponse.arrayBuffer();

        const imageId = workbook.addImage({
            buffer: imageBuffer,
            extension: 'jpeg',
        });

        worksheet.addImage(imageId, {
            tl: { col: 0, row: 0 },
            br: { col: 3, row: 1 },
        });
        // 1. Ghi header vào dòng 4
        const headers = Object.keys(headerMapExport); 
        const headerRow = worksheet.getRow(4);
        headerRow.values = [, ...headers]; // thêm ',' để khớp cột A
        headerRow.height = 20;

        headers.forEach((_, colIndex) => {
            const cell = headerRow.getCell(colIndex + 1); // vì colIndex bắt đầu từ 0
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'BFBFBF' }, // màu xám nhạt
            };
            cell.font = {
                name: 'Times New Roman',
                size: 10,
                bold: true,
            };
            cell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' },
            };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
        });
        headerRow.commit();
        // 2. Ghi dữ liệu bắt đầu từ dòng 5
        dataSource.forEach((item, index) => {
            const row = worksheet.getRow(5 + index);
            const values = [];
            headers.forEach((header, headerIndex) => {
                const key = headerMapExport[header];

                let value;

                // Nếu là cột STT (vị trí đầu tiên)
                if (headerIndex === 0) {
                    value = index + 1;
                } else {
                    value = item[key];
                    // Format nếu là ngày
                    if (value && key.toLowerCase().includes('date')) {
                         value = moment(value).format('DD/MM/YYYY');
                    }
                }
                if(key === 'status') {
                    if(item[key] === 'PENDING') {
                        const TempVal = item.expired_time > toDate ? 'PENDING' : 'EXPIRED'
                        console.log(TempVal)
                        value = TempVal
                    }
                }
                //Cập nhật Status Cancel
                values.push(value ?? '');
            });
            row.values = [, ...values]; // thêm ',' để bắt đầu từ cột A
            row.font = { name: 'Times New Roman', size: 10 }; // Font cho dữ liệu
            row.alignment = { horizontal: 'center', vertical: 'middle' };
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' },
                };
            });
            row.commit();
        });
        // 3. Set độ rộng cột
        worksheet.columns = headers.map((h) => ({
            width: Math.max(h.length + 5, 10),
        }));
        // Tạo file và tải xuống
        const blob = await workbook.xlsx.writeBuffer();
        saveAs(new Blob([blob]), `Report - MBBANK Từ ngày ${formDate.format('DD/MM/YYYY')} đến ngày ${toDate.format('DD/MM/YYYY')}.xlsx`);
        resolve('Success')
        } catch (error) {
        console.log(error)
        reject('Fail')
        }
    });
}
