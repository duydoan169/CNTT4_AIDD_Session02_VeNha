# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi  | Kết quả npm test | Quyết định | Lý do và bằng chứng                                                                  |
|------|------|-----------------------|---|----------------|---|---|--------------------------------------------------------------------------------------|
| 1    | A    | d7b2903               | Hỏi trước | src/filters.js | 14 test, 7 pass, 7 fail | Giữ | 3/3 test Phần A đạt, các test còn lỗi thuộc B, C, D chưa triển khai                  |
| 2    | B    | 16c1e4a               | Hỏi trước | src/report.js  | 14 test, 9 pass, 5 fail | Giữ | 2/2 test Phần B đạt, Phần A tiếp tục đạt; các test còn lỗi thuộc C, D chưa triển khai |
| 3    | C    | 678210f               | Hỏi trước | src/tasks.js   | 14 test, 12 pass, 2 fail | Giữ | 3/3 test Phần C đạt; A, B tiếp tục đạt; 2 test còn lỗi thuộc Phần D chưa triển khai  |
| -    | D    | 30c4d19               | Không dùng agent | -              | 14 test, 12 pass| Giữ | 3/3 test Phần D đạt; A, B, C tiếp tục đạt                                            |

## Yêu cầu đã gửi

### Lượt 1

Hoàn thành filterByStatus trong src/filters.js, không sửa file khác.

'all': trả tất cả; 'active': chưa hoàn thành; 'done': đã hoàn thành.
Chỉ done === true mới là hoàn thành, mọi giá trị khác là chưa.
status được trim() và chuyển chữ thường; không phải chuỗi, thiếu, null hoặc không hợp lệ thì coi như 'all', không báo lỗi.
Trả về mảng mới, không đổi tasks gốc, giữ nguyên thứ tự.

Đọc file trước, chỉ làm đúng hàm này, giải thích ngắn sau khi sửa, không commit. Nêu kế hoạch và chờ tôi duyệt.

### Lượt 2

Hoàn thành countOverdueByAssignee trong src/report.js, chỉ sửa file này, không cài thư viện.

Đếm việc quá hạn theo người được giao.
Quá hạn: done !== true, hạn hợp lệ YYYY-MM-DD, nhỏ hơn ngày hiện tại (đến hạn hôm nay không tính).
Ngày hiện tại lấy từ now theo giờ địa phương, không dùng toISOString() hay giờ hệ thống.
Tên người được giao trim(); thiếu, không phải chuỗi hoặc rỗng thì dùng Chưa giao.
Chỉ trả về người có ít nhất một việc quá hạn.
now không hợp lệ: ném lỗi Thời điểm không hợp lệ.

Đọc file liên quan, nêu kế hoạch, chờ xác nhận rồi mới sửa. Tự kiểm tra các trường hợp (quá hạn, đã xong, hạn hôm nay, không có người giao, nhiều việc cùng người, now sai, múi giờ khác). Báo cáo file sửa, cách xác định ngày, cách xử lý người được giao, các trường hợp đã test, xác nhận không sửa ngoài phạm vi. Không commit.

### Lượt 3

Hoàn thành renameTask(list, id, newTitle) trong src/tasks.js, chỉ sửa file này.

Đổi tiêu đề công việc theo id, trả về mảng mới, không sửa list hay object gốc.
trim() tiêu đề trước khi lưu; giữ nguyên các trường và công việc khác.
Không phải chuỗi hoặc rỗng: ném Tiêu đề phải là chuỗi khác rỗng.
Dài hơn 60 ký tự: ném Tiêu đề tối đa 60 ký tự.
Không thấy ID: ném Không có việc T9 (T9 là ID truyền vào).

Đọc src/tasks.js và test liên quan, nêu kế hoạch, chờ xác nhận rồi mới sửa. Cuối cùng báo cáo file sửa, thay đổi và kết quả kiểm tra. Không commit.
