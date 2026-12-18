# Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn

> **Nhóm chuyên môn:** Bất động sản, Xây dựng & Đấu thầu | **Kho độc lập:** `vbc-official/reb-deposit-sale-lease-contracts` | **Giấy phép:** MIT

Soạn thảo và rà soát các điều khoản trọng yếu trong hợp đồng đặt cọc, hợp đồng mua bán/chuyển nhượng và hợp đồng cho thuê bất động sản nhằm bảo vệ quyền lợi, phân bổ rủi ro và tránh vô hiệu theo pháp luật hiện hành.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi bên mua hoặc bên bán cần soạn hợp đồng đặt cọc giữ chỗ có ràng buộc phạt cọc rõ ràng.
- Khi ký kết hợp đồng chuyển nhượng nhà đất hoặc hợp đồng thuê mặt bằng kinh doanh, văn phòng, nhà xưởng dài hạn.
- Khi cần rà soát dự thảo hợp đồng do chủ đầu tư hoặc đối tác cung cấp để phát hiện điều khoản bất lợi.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `reb-deposit-sale-lease-contracts` để thực hiện: Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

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


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại giao dịch và đối tượng tài sản** | Đặt cọc, chuyển nhượng hay cho thuê; địa chỉ, số thửa, diện tích, tình trạng pháp lý và hiện trạng tài sản bàn giao. |
| **Thông tin các bên tham gia** | Thông tin pháp lý cá nhân/doanh nghiệp, người đại diện theo pháp luật hoặc theo ủy quyền, thông tin tài khoản nhận thanh toán. |
| **Giá trị giao dịch và tiến độ thanh toán** | Giá chuyển nhượng/giá thuê (đã gồm hay chưa gồm VAT, phí bảo trì, phí quản lý), lộ trình thanh toán và đồng tiền thanh toán. |
| **Thời hạn và điều kiện bàn giao/chấm dứt** | Thời điểm công chứng, thời hạn bàn giao nhà đất, điều kiện phạt vi phạm, bất khả kháng và giải quyết tranh chấp. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại giao dịch và đối tượng tài sản": "<Đặt cọc, chuyển nhượng hay cho thuê; địa chỉ, số>",
  "Thông tin các bên tham gia": "<Thông tin pháp lý cá nhân/doanh nghiệp, người đạ>",
  "Giá trị giao dịch và tiến độ thanh toán": "<Giá chuyển nhượng/giá thuê (đã gồm hay chưa gồm >",
  "Thời hạn và điều kiện bàn giao/chấm dứt": "<Thời điểm công chứng, thời hạn bàn giao nhà đất,>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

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

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc thanh toán không dùng tiền mặt: Doanh nghiệp kinh doanh BĐS bắt buộc nhận thanh toán qua tài khoản ngân hàng theo Luật KDBĐS 2023.
- Giới hạn phạt vi phạm hợp đồng thương mại: Tối đa 8% giá trị phần nghĩa vụ hợp đồng bị vi phạm (theo Luật Thương mại 2005); hợp đồng dân sự do các bên thỏa thuận trừ trường hợp luật chuyên ngành có quy định khác.
- Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở giữa cá nhân với nhau bắt buộc phải công chứng hoặc chứng thực mới có hiệu lực.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ghi giá chuyển nhượng trên hợp đồng công chứng thấp hơn giá giao dịch thực tế để giảm thuế, gây rủi ro mất trắng phần chênh lệch khi hợp đồng bị tuyên vô hiệu hoặc bị truy thu thuế.
- [!] Hợp đồng thuê dài hạn không quy định điều kiện chấm dứt trước hạn và cách xử lý tài sản gắn liền với đất khi hết hạn thuê.
- [!] Thanh toán 100% giá trị hợp đồng ngay tại thời điểm ký công chứng khi bên bán chưa bàn giao nhà và chưa hoàn tất giải chấp/sang tên.

### Checklist đầu ra bắt buộc
- [ ] Dự thảo Hợp đồng đặt cọc / Chuyển nhượng / Cho thuê hoàn chỉnh kèm các phụ lục.
- [ ] Bảng tóm tắt điều khoản thương mại và phân bổ rủi ro (Term Sheet / Risk Matrix).
- [ ] Mẫu Biên bản bàn giao mặt bằng/tài sản và danh mục nội thất đính kèm.
- [ ] Checklist thủ tục công chứng và chứng từ thanh toán không dùng tiền mặt.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/reb-deposit-sale-lease-contracts.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\reb-deposit-sale-lease-contracts` (Windows) hoặc `~/.gemini/config/plugins/reb-deposit-sale-lease-contracts` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/reb-deposit-sale-lease-contracts/` vào `.agents/skills/reb-deposit-sale-lease-contracts` hoặc `.claude/skills/reb-deposit-sale-lease-contracts`.

### Cấu trúc tệp trong Repository
```text
reb-deposit-sale-lease-contracts/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/reb-deposit-sale-lease-contracts/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
