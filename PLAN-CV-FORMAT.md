# Plan: Chuyển trang web thành đúng format CV

Ngày lập: 2026-12-14
Nhánh: `master-cv`
Liên quan: `PLAN-UI-CV.md` (plan dựng site ban đầu)

---

## 1. Hiện trạng

Trang chủ hiện tại là **landing page portfolio**, chưa phải CV:

| Phần hiện có | Vấn đề so với CV |
|---|---|
| Hero lớn: chức danh, tên, tagline, 3 nút CTA, chip "focus" | CV chỉ cần tên + chức danh + **dòng liên hệ**. Nút và chip là kiểu marketing. |
| `01 About` + 4 ô số liệu (stat grid) | CV gọi là **Summary**, 3–4 dòng. Ô số liệu to không phải format CV; số liệu nên nằm trong bullet. |
| `02 Projects` dạng thẻ, link "Read case study" | Dự án đứng **trước** kinh nghiệm; thẻ quá to; thiếu năm, vai trò. |
| `03 Skills` dạng chip | CV dùng dòng chữ theo nhóm, gọn hơn. |
| `04 Experience` timeline, nằm gần cuối | Kinh nghiệm phải đứng **ngay sau Summary**. Đang có `TODO – present`, thiếu tên công ty, địa điểm, tháng/năm. |
| `05 Contact` ở cuối trang | Liên hệ phải ở **đầu** CV. Hiện chỉ có link GitHub. |
| — | **Thiếu hẳn:** Học vấn, Ngoại ngữ, Chứng chỉ (nếu có). |
| Print stylesheet chỉ đổi màu + cỡ chữ | Chưa căn khổ A4, chưa kiểm soát số trang, ngắt trang theo cả section nên dễ để trống nửa trang. |
| Footer: "Built with Astro" | Sai — site dùng Angular. |

---

## 2. Format CV đích

Một cột, đọc được bởi ATS (hệ thống lọc CV), in ra **tối đa 2 trang A4**.

```
┌──────────────────────────────────────────────┐
│ PHUNG KHAC HA                                │
│ Backend .NET Engineer · AI Agent Orchestration│
│ email · SĐT · Hà Nội, VN · linkedin · github │
├──────────────────────────────────────────────┤
│ SUMMARY            3–4 dòng                  │
│ EXPERIENCE         ngược thời gian           │
│   Vai trò — Công ty            MM/YYYY – nay │
│   Địa điểm · tech stack                       │
│   • động từ + việc + kết quả (có số)          │
│ PROJECTS           2–3 dự án, mỗi dự án 2–3 bullet + link chi tiết │
│ SKILLS             mỗi nhóm 1 dòng chữ        │
│ EDUCATION          Trường — Ngành — năm       │
│ LANGUAGES          Tiếng Việt (bản ngữ), English (mức) │
│ CERTIFICATIONS     (nếu có)                   │
└──────────────────────────────────────────────┘
```

Trên màn hình: CV hiển thị như **một tờ giấy A4** (nền trắng, đổ bóng nhẹ) ở giữa trang.
Thanh công cụ nhỏ phía trên tờ giấy (không in): `EN / VI` · `Tải PDF` · `GitHub`.
Tờ giấy luôn nền sáng; chế độ tối chỉ đổi màu nền xung quanh.

3 trang case study (`/projects/...`) **giữ nguyên**, dùng làm phần "xem chi tiết" từ mục Projects.

---

## 3. Các bước thực hiện

### Bước 1 — Mô hình dữ liệu (`src/app/i18n/types.ts`)
- `person`: thêm `contact` gồm `email`, `phone?`, `location`, `links[]` (LinkedIn, GitHub, website); thêm `photo?`.
- `experience[]`: đổi thành `role`, `company`, `location`, `start`, `end` (null = hiện tại), `bullets[]`, `stack[]`.
- `projects[]`: thêm `year`, `cvBullets[]` (2–3 dòng ngắn cho CV; phần dài giữ cho case study).
- Thêm `education[]`, `languages[]`, `certifications[]`.
- Bỏ `stats` khỏi trang chủ (vẫn dùng `results` trong case study). Bỏ `person.focus`, `tagline`.
- Cập nhật `nav`, `ui` cho tên section mới.

### Bước 2 — Nội dung (`en.ts`, `vi.ts`)
- Viết lại Summary 3–4 dòng.
- Viết bullet kinh nghiệm theo mẫu *động từ + việc + kết quả*, đưa số liệu vào bullet
  (2.200+ test, 4 service, .NET 10, 40+ ticket, 6 AI tool…).
- Rút mỗi dự án còn 2–3 bullet.
- Skills: giữ 7 nhóm, hiển thị thành dòng chữ cách nhau bằng dấu `·`.
- Điền Education / Languages / Certifications theo thông tin ở mục 5.
- Giữ quy tắc ẩn danh: không tên khách hàng, mã ticket, số PR.

### Bước 3 — Giao diện trang chủ (`pages/home/home.html`, `home.css`)
- Viết lại template theo thứ tự ở mục 2; dùng thẻ ngữ nghĩa (`header`, `section`, `h2`, `ul`).
- Bỏ hero, CTA, chip, số thứ tự section, stat grid, thẻ dự án.
- Mỗi mục kinh nghiệm: dòng 1 vai trò — công ty, ngày canh phải; dòng 2 địa điểm, stack (chữ nhỏ, xám).
- Typography CV: chữ thân 10.5–11pt khi in, tiêu đề section in hoa nhỏ có gạch dưới mảnh, 1 màu nhấn.

### Bước 4 — Layout chung (`layout/header.ts`, `footer.ts`, `shell.ts`)
- Header thu gọn thành thanh công cụ (EN/VI, theme, Tải PDF); bỏ menu anchor 5 mục.
- Footer: sửa "Built with Astro" → "Angular", thu gọn.
- Case study vẫn dùng shell hiện tại.

### Bước 5 — In / PDF (`styles.css`)
- `@page { size: A4; margin: 12mm 14mm; }`.
- `break-inside: avoid` cho **từng mục** (một công việc, một dự án), không cho cả section.
- Ẩn thanh công cụ, bỏ đổ bóng tờ giấy, hiện URL đầy đủ của link liên hệ.
- Mục tiêu: EN và VI đều ≤ 2 trang.
- Tuỳ chọn: script `scripts/cv-pdf.mjs` dùng Playwright xuất `public/cv.pdf` sau build để nút "Tải PDF" tải file thật thay vì mở hộp thoại in. (Thêm devDependency — làm sau khi layout xong.)

### Bước 6 — SEO
- `seo.service.ts`: JSON-LD `Person` thêm `jobTitle`, `email`, `address`, `alumniOf`, `knowsLanguage`, `sameAs`.
- Cập nhật `meta.title`, `meta.description` nếu đổi chức danh.

### Bước 7 — Kiểm tra
- `npm run build` không lỗi, prerender đủ route EN/VI.
- Xem preview: desktop, mobile (375px), dark mode.
- Giả lập in (`emulateMedia print`) đếm số trang EN và VI.
- Rà lần cuối: không còn `TODO`, không lộ thông tin nội bộ.
- Lighthouse ≥ 95.

---

## 4. File sẽ sửa

```
src/app/i18n/types.ts        mô hình dữ liệu
src/app/i18n/en.ts, vi.ts    nội dung
src/app/pages/home/*         template + CSS CV
src/app/layout/*.ts          thanh công cụ, footer
src/app/core/seo.service.ts  JSON-LD
src/styles.css               print A4
src/app/shared/stat-grid.ts  chỉ còn dùng trong case study (không xoá)
scripts/cv-pdf.mjs           (tuỳ chọn) xuất PDF
```

---

## 5. Thông tin cần bạn cung cấp

Không có các thông tin này thì CV sẽ để trống hoặc phải bỏ section:

1. **Liên hệ:** email công khai, số điện thoại (có hiện không?), thành phố, link LinkedIn.
2. **Kinh nghiệm:** tên công ty (hay giữ ẩn danh?), chức danh chính thức, tháng/năm bắt đầu; các công ty trước đó (nếu có).
3. **Học vấn:** trường, ngành, năm tốt nghiệp.
4. **Ngoại ngữ:** mức tiếng Anh (ví dụ IELTS/TOEIC hoặc "professional working").
5. **Chứng chỉ** (nếu có).
6. **Ảnh đại diện:** có đưa vào không? (CV ở VN hay có ảnh; CV gửi nước ngoài thường không.)
7. **Chức danh hiển thị:** giữ "Backend .NET Engineer · AI Agent Orchestration" hay đổi.
