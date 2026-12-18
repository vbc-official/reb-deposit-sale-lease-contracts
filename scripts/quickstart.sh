#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="327"
SKILL_SLUG="reb-deposit-sale-lease-contracts"
REPO_URL="https://github.com/vbc-official/reb-deposit-sale-lease-contracts.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại giao dịch và đối tượng tài sản" "Đặt cọc, chuyển nhượng hay cho thuê; địa chỉ, số thửa, diện tích, tình trạng pháp lý và hiện trạng tài sản bàn giao."
  printf '  - %s: %s\n' "Thông tin các bên tham gia" "Thông tin pháp lý cá nhân/doanh nghiệp, người đại diện theo pháp luật hoặc theo ủy quyền, thông tin tài khoản nhận thanh toán."
  printf '  - %s: %s\n' "Giá trị giao dịch và tiến độ thanh toán" "Giá chuyển nhượng/giá thuê (đã gồm hay chưa gồm VAT, phí bảo trì, phí quản lý), lộ trình thanh toán và đồng tiền thanh toán."
  printf '  - %s: %s\n' "Thời hạn và điều kiện bàn giao/chấm dứt" "Thời điểm công chứng, thời hạn bàn giao nhà đất, điều kiện phạt vi phạm, bất khả kháng và giải quyết tranh chấp."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Dự thảo Hợp đồng đặt cọc / Chuyển nhượng / Cho thuê hoàn chỉnh kèm các phụ lục."
  printf '%s\n' "2. [ ] Bảng tóm tắt điều khoản thương mại và phân bổ rủi ro (Term Sheet / Risk Matrix)."
  printf '%s\n' "3. [ ] Mẫu Biên bản bàn giao mặt bằng/tài sản và danh mục nội thất đính kèm."
  printf '%s\n' "4. [ ] Checklist thủ tục công chứng và chứng từ thanh toán không dùng tiền mặt."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
