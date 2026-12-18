---
name: reb-deposit-sale-lease-contracts
description: >-
  Kích hoạt khi: Khi bên mua hoặc bên bán cần soạn hợp đồng đặt cọc giữ chỗ có ràng buộc phạt cọc rõ ràng. Soạn thảo và rà soát các điều khoản trọng yếu trong hợp đồng đặt cọc, hợp đồng mua bán/chuyển nhượng và hợp đồng cho thuê bất động sản nhằm bảo vệ quyền lợi, phân bổ rủi ro và tránh vô hiệu theo pháp luật hiện hành. Đầu ra: Dự thảo Hợp đồng đặt cọc / Chuyển nhượng / Cho thuê hoàn chỉnh kèm các phụ lục.
---

# Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn

> **Nhóm chuyên môn:** Bất động sản, Xây dựng & Đấu thầu | **Repository:** `vbc-official/reb-deposit-sale-lease-contracts`

## 1. Khi nào kích hoạt
- Khi bên mua hoặc bên bán cần soạn hợp đồng đặt cọc giữ chỗ có ràng buộc phạt cọc rõ ràng.
- Khi ký kết hợp đồng chuyển nhượng nhà đất hoặc hợp đồng thuê mặt bằng kinh doanh, văn phòng, nhà xưởng dài hạn.
- Khi cần rà soát dự thảo hợp đồng do chủ đầu tư hoặc đối tác cung cấp để phát hiện điều khoản bất lợi.

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Bộ luật Dân sự 2015 (quy định về đặt cọc tại Điều 328, mua bán tài sản và thuê tài sản).
- Luật Kinh doanh bất động sản 2023 và Nghị định 96/2024/NĐ-CP về mẫu hợp đồng kinh doanh BĐS.
- Luật Nhà ở 2023 và Luật Công chứng về hình thức hợp đồng chuyển nhượng, cho thuê.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại giao dịch và đối tượng tài sản** | Đặt cọc, chuyển nhượng hay cho thuê; địa chỉ, số thửa, diện tích, tình trạng pháp lý và hiện trạng tài sản bàn giao. |
| **Thông tin các bên tham gia** | Thông tin pháp lý cá nhân/doanh nghiệp, người đại diện theo pháp luật hoặc theo ủy quyền, thông tin tài khoản nhận thanh toán. |
| **Giá trị giao dịch và tiến độ thanh toán** | Giá chuyển nhượng/giá thuê (đã gồm hay chưa gồm VAT, phí bảo trì, phí quản lý), lộ trình thanh toán và đồng tiền thanh toán. |
| **Thời hạn và điều kiện bàn giao/chấm dứt** | Thời điểm công chứng, thời hạn bàn giao nhà đất, điều kiện phạt vi phạm, bất khả kháng và giải quyết tranh chấp. |

## 4. Quy trình thực hiện từng bước
### Bước 1: Xác định cấu trúc hợp đồng và hình thức pháp lý bắt buộc
  - Xác định hợp đồng có thuộc trường hợp bắt buộc công chứng, chứng thực hay lập theo mẫu quy định tại Nghị định 96/2024/NĐ-CP.
  - Kiểm tra tư cách chủ thể ký kết và thẩm quyền phê duyệt (nghị quyết HĐTV/HĐQT nếu là doanh nghiệp giao dịch tài sản lớn).

### Bước 2: Thiết kế điều khoản giá, thuế phí và lộ trình thanh toán
  - Quy định rõ bên nào chịu thuế TNCN, lệ phí trước bạ, phí công chứng, phí thẩm định hồ sơ và phí môi giới.
  - Gắn mỗi đợt thanh toán với một mốc pháp lý cụ thể (ký cọc, công chứng, nộp hồ sơ sang tên, nhận sổ/bàn giao thực tế) và thanh toán qua chuyển khoản ngân hàng.

### Bước 3: Soạn điều khoản cam kết pháp lý và xử lý đặt cọc
  - Bổ sung cam kết tài sản không tranh chấp, không quy hoạch thu hồi, không kê biên; nếu sai cam kết thì bên nhận cọc phải trả lại cọc và bồi thường tương đương tiền cọc.
  - Quy định rõ trường hợp bất khả kháng hoặc không vay được ngân hàng (nếu có thỏa thuận) để tránh tranh chấp mất cọc oan.

### Bước 4: Hoàn thiện điều khoản bàn giao, bảo hành và chấm dứt (đối với thuê)
  - Với hợp đồng thuê: quy định rõ thời gian miễn tiền thuê để thi công (fit-out), cơ chế điều chỉnh giá thuê hàng năm (trần tăng giá), hoàn trả mặt bằng và xử lý tiền cọc thuê.
  - Đính kèm Phụ lục Biên bản bàn giao hiện trạng, danh mục trang thiết bị và chỉ số điện nước tại thời điểm nhận.

### Bước 5: Rà soát chéo điều khoản phạt vi phạm và cơ chế giải quyết tranh chấp
  - Phân biệt rõ phạt cọc (theo Điều 328 BLDS) với phạt vi phạm hợp đồng và bồi thường thiệt hại thực tế.
  - Chọn cơ quan giải quyết tranh chấp phù hợp (Tòa án nơi có BĐS hoặc Trọng tài thương mại đối với giao dịch BĐS thương mại).

## 5. Công thức & Quy tắc kiểm soát
- Quy tắc thanh toán không dùng tiền mặt: Doanh nghiệp kinh doanh BĐS bắt buộc nhận thanh toán qua tài khoản ngân hàng theo Luật KDBĐS 2023.
- Giới hạn phạt vi phạm hợp đồng thương mại: Tối đa 8% giá trị phần nghĩa vụ hợp đồng bị vi phạm (theo Luật Thương mại 2005); hợp đồng dân sự do các bên thỏa thuận trừ trường hợp luật chuyên ngành có quy định khác.
- Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở giữa cá nhân với nhau bắt buộc phải công chứng hoặc chứng thực mới có hiệu lực.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Ghi giá chuyển nhượng trên hợp đồng công chứng thấp hơn giá giao dịch thực tế để giảm thuế, gây rủi ro mất trắng phần chênh lệch khi hợp đồng bị tuyên vô hiệu hoặc bị truy thu thuế.
- [!] Hợp đồng thuê dài hạn không quy định điều kiện chấm dứt trước hạn và cách xử lý tài sản gắn liền với đất khi hết hạn thuê.
- [!] Thanh toán 100% giá trị hợp đồng ngay tại thời điểm ký công chứng khi bên bán chưa bàn giao nhà và chưa hoàn tất giải chấp/sang tên.

### Checklist đầu ra bắt buộc
- [ ] Dự thảo Hợp đồng đặt cọc / Chuyển nhượng / Cho thuê hoàn chỉnh kèm các phụ lục.
- [ ] Bảng tóm tắt điều khoản thương mại và phân bổ rủi ro (Term Sheet / Risk Matrix).
- [ ] Mẫu Biên bản bàn giao mặt bằng/tài sản và danh mục nội thất đính kèm.
- [ ] Checklist thủ tục công chứng và chứng từ thanh toán không dùng tiền mặt.
