#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "327",
  "slug": "reb-deposit-sale-lease-contracts",
  "title": "Soạn thảo Hợp đồng đặt cọc, chuyển nhượng và cho thuê BĐS an toàn",
  "description": "Soạn thảo và rà soát các điều khoản trọng yếu trong hợp đồng đặt cọc, hợp đồng mua bán/chuyển nhượng và hợp đồng cho thuê bất động sản nhằm bảo vệ quyền lợi, phân bổ rủi ro và tránh vô hiệu theo pháp luật hiện hành.",
  "category": "Bất động sản, Xây dựng & Đấu thầu",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại giao dịch và đối tượng tài sản",
      "detail": "Đặt cọc, chuyển nhượng hay cho thuê; địa chỉ, số thửa, diện tích, tình trạng pháp lý và hiện trạng tài sản bàn giao."
    },
    {
      "field": "Thông tin các bên tham gia",
      "detail": "Thông tin pháp lý cá nhân/doanh nghiệp, người đại diện theo pháp luật hoặc theo ủy quyền, thông tin tài khoản nhận thanh toán."
    },
    {
      "field": "Giá trị giao dịch và tiến độ thanh toán",
      "detail": "Giá chuyển nhượng/giá thuê (đã gồm hay chưa gồm VAT, phí bảo trì, phí quản lý), lộ trình thanh toán và đồng tiền thanh toán."
    },
    {
      "field": "Thời hạn và điều kiện bàn giao/chấm dứt",
      "detail": "Thời điểm công chứng, thời hạn bàn giao nhà đất, điều kiện phạt vi phạm, bất khả kháng và giải quyết tranh chấp."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định cấu trúc hợp đồng và hình thức pháp lý bắt buộc",
      "actions": [
        "Xác định hợp đồng có thuộc trường hợp bắt buộc công chứng, chứng thực hay lập theo mẫu quy định tại Nghị định 96/2024/NĐ-CP.",
        "Kiểm tra tư cách chủ thể ký kết và thẩm quyền phê duyệt (nghị quyết HĐTV/HĐQT nếu là doanh nghiệp giao dịch tài sản lớn)."
      ]
    },
    {
      "stepTitle": "Thiết kế điều khoản giá, thuế phí và lộ trình thanh toán",
      "actions": [
        "Quy định rõ bên nào chịu thuế TNCN, lệ phí trước bạ, phí công chứng, phí thẩm định hồ sơ và phí môi giới.",
        "Gắn mỗi đợt thanh toán với một mốc pháp lý cụ thể (ký cọc, công chứng, nộp hồ sơ sang tên, nhận sổ/bàn giao thực tế) và thanh toán qua chuyển khoản ngân hàng."
      ]
    },
    {
      "stepTitle": "Soạn điều khoản cam kết pháp lý và xử lý đặt cọc",
      "actions": [
        "Bổ sung cam kết tài sản không tranh chấp, không quy hoạch thu hồi, không kê biên; nếu sai cam kết thì bên nhận cọc phải trả lại cọc và bồi thường tương đương tiền cọc.",
        "Quy định rõ trường hợp bất khả kháng hoặc không vay được ngân hàng (nếu có thỏa thuận) để tránh tranh chấp mất cọc oan."
      ]
    },
    {
      "stepTitle": "Hoàn thiện điều khoản bàn giao, bảo hành và chấm dứt (đối với thuê)",
      "actions": [
        "Với hợp đồng thuê: quy định rõ thời gian miễn tiền thuê để thi công (fit-out), cơ chế điều chỉnh giá thuê hàng năm (trần tăng giá), hoàn trả mặt bằng và xử lý tiền cọc thuê.",
        "Đính kèm Phụ lục Biên bản bàn giao hiện trạng, danh mục trang thiết bị và chỉ số điện nước tại thời điểm nhận."
      ]
    },
    {
      "stepTitle": "Rà soát chéo điều khoản phạt vi phạm và cơ chế giải quyết tranh chấp",
      "actions": [
        "Phân biệt rõ phạt cọc (theo Điều 328 BLDS) với phạt vi phạm hợp đồng và bồi thường thiệt hại thực tế.",
        "Chọn cơ quan giải quyết tranh chấp phù hợp (Tòa án nơi có BĐS hoặc Trọng tài thương mại đối với giao dịch BĐS thương mại)."
      ]
    }
  ],
  "rules": [
    "Quy tắc thanh toán không dùng tiền mặt: Doanh nghiệp kinh doanh BĐS bắt buộc nhận thanh toán qua tài khoản ngân hàng theo Luật KDBĐS 2023.",
    "Giới hạn phạt vi phạm hợp đồng thương mại: Tối đa 8% giá trị phần nghĩa vụ hợp đồng bị vi phạm (theo Luật Thương mại 2005); hợp đồng dân sự do các bên thỏa thuận trừ trường hợp luật chuyên ngành có quy định khác.",
    "Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở giữa cá nhân với nhau bắt buộc phải công chứng hoặc chứng thực mới có hiệu lực."
  ],
  "pitfalls": [
    "Ghi giá chuyển nhượng trên hợp đồng công chứng thấp hơn giá giao dịch thực tế để giảm thuế, gây rủi ro mất trắng phần chênh lệch khi hợp đồng bị tuyên vô hiệu hoặc bị truy thu thuế.",
    "Hợp đồng thuê dài hạn không quy định điều kiện chấm dứt trước hạn và cách xử lý tài sản gắn liền với đất khi hết hạn thuê.",
    "Thanh toán 100% giá trị hợp đồng ngay tại thời điểm ký công chứng khi bên bán chưa bàn giao nhà và chưa hoàn tất giải chấp/sang tên."
  ],
  "checklist": [
    "Dự thảo Hợp đồng đặt cọc / Chuyển nhượng / Cho thuê hoàn chỉnh kèm các phụ lục.",
    "Bảng tóm tắt điều khoản thương mại và phân bổ rủi ro (Term Sheet / Risk Matrix).",
    "Mẫu Biên bản bàn giao mặt bằng/tài sản và danh mục nội thất đính kèm.",
    "Checklist thủ tục công chứng và chứng từ thanh toán không dùng tiền mặt."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
