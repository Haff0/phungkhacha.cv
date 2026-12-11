# Plan: Thiết kế UI trang CV cho GitHub Pages + domain ola.cv

Ngày lập: 2026-12-11
Repo: `Haff0/phungkhacha.cv`, nhánh `master-cv`
Nguồn nội dung: `TONG-KET-DU-AN.txt`, `tong-ket-cong-viec-2026-12-11.txt`

---

## 1. Mục tiêu

- Một trang CV / portfolio cá nhân, tĩnh, nhanh, chạy trên GitHub Pages.
- Truy cập qua domain riêng thuộc `ola.cv` (HTTPS bắt buộc).
- Nội dung chính: năng lực backend .NET + xây dựng hệ thống điều phối AI agent, lấy từ 2 file tổng kết.
- Song ngữ: tiếng Anh (mặc định, cho nhà tuyển dụng) và tiếng Việt.

---

## 2. Review 2 file nguồn

### 2.1 Hai file nói gì

| | `TONG-KET-DU-AN.txt` | `tong-ket-cong-viec-2026-12-11.txt` |
|---|---|---|
| Trọng tâm | Sản phẩm AI-Tool-Management + kit AI workspace | Task Jira chi tiết theo repo + framework AI workspace |
| Mức chi tiết | Theo plan (001–083) | Theo ticket, PR, môi trường UAT |
| Trùng lặp | ~60–70% trùng nhau ở phần AI workspace và danh sách plan | |

Cả hai đều là **log công việc nội bộ**, không phải nội dung CV. Cần chắt lọc, viết lại thành thành tựu.

### 2.2 Chất liệu tốt cho CV

1. **AI-Tool-Management** — nền tảng điều phối nhiều AI CLI (Claude, Codex, Aider, Ollama…):
   complexity router, multi-agent dispatch, sandbox, RabbitMQ/Outbox, PostgreSQL RLS đa tenant,
   human approval gate, secret scanning, eval suite (21 golden tasks), best-of-N, self-repair,
   Angular dashboard, bot chat "Haff".
   Số liệu: 78 plan, 17 đã kiểm chứng, 25 xong code; ~2.200+ test .NET, build 0 warning.
2. **AI Workspace Kit** — framework dùng chung cho 6+ AI coding tool: rule, 15 hook guard,
   19 skill, agent registry, quy trình task 6 bước, hệ thống "lessons" học từ lỗi,
   đo và giảm token, Runs Dashboard.
3. **Backend doanh nghiệp (.NET, 4 repo)** — membership, ticketing, quản lý kho cho
   nhiều khách hàng: Stripe payment/renewal, Gift Aid, Hangfire job, EF migrations,
   nâng cấp .NET 10, tách Main Database, cherry-pick/hotfix, cải thiện pipeline deploy.
   Số liệu: ~40 task có log, ~50 bản tóm tắt, hàng chục PR.

### 2.3 Vấn đề phải xử lý trước khi đưa lên web

> **Quan trọng:** GitHub Pages miễn phí yêu cầu repo **public**. Hai file txt hiện đang
> untracked trong repo này — **không được commit chúng**.

- **Thông tin nội bộ / khách hàng (NDA):** tên công ty và khách hàng (ECR, Cadw, GWR, TFW, ONTC,
  AWC, Tesco), mã ticket (YC-, YS-, YT-, DEP-, RAIL-), số PR, tên repo Bitbucket, tên môi trường
  UAT/Live, chi tiết lỗi bảo mật (CR-1, H-5, Auth trong Serilog). → Ẩn danh hoá toàn bộ,
  ví dụ "UK heritage & rail operator platforms".
- **Repo `Haff0/AI-Tool-Management`:** cần xác nhận public hay private trước khi gắn link.
- **Trạng thái "chưa nghiệm thu":** nhiều plan done-unverified / draft. Trên CV chỉ nêu
  cái đã làm được; không liệt kê 36 plan chưa xong.
- **Thiếu dữ liệu CV cơ bản:** họ tên đầy đủ, chức danh, số năm kinh nghiệm, công ty/thời gian
  làm việc, học vấn, liên hệ, ảnh. 2 file chỉ phủ khoảng 10–12/2026.
- **Ngôn ngữ:** nội dung gốc tiếng Việt, cần viết bản tiếng Anh.
- **README.md đang là UTF-16 LE** → chuyển sang UTF-8 để GitHub/build tool đọc đúng.

---

## 3. Kiến trúc thông tin (sitemap)

```
/                 Trang chính (single page, cuộn)
  #hero           Tên, chức danh, 1 câu định vị, nút CV PDF / GitHub / Liên hệ
  #about          3–4 câu giới thiệu
  #highlights     4 thẻ số liệu
  #projects       3 case study dạng thẻ
  #skills         Nhóm kỹ năng
  #experience     Timeline
  #contact        Liên hệ
/projects/ai-orchestration/   Case study AI-Tool-Management
/projects/ai-workspace-kit/   Case study AI Workspace Kit
/projects/enterprise-backend/ Case study backend (đã ẩn danh)
/vi/...           Bản tiếng Việt cùng cấu trúc
/cv.pdf           Bản CV in được
/404.html
```

### Nội dung đề xuất từng phần

- **Hero:** "Backend .NET Engineer · AI Agent Orchestration" (chờ xác nhận chức danh).
- **Highlights:** `2,200+ automated tests` · `78 planned features, 42 built` ·
  `6 AI coding tools unified` · `4 production backend services`.
- **Skills:**
  - Backend: C#, .NET 8/10, ASP.NET Core, EF Core, Hangfire, REST/SSE, API versioning
  - Data & messaging: PostgreSQL (RLS), SQL Server, RabbitMQ, Outbox pattern
  - Payments: Stripe (charges, refunds, webhooks), Direct Debit
  - DevOps: Docker/Compose, GitHub Actions, Bitbucket Pipelines, GHCR, Trivy, SemVer release
  - Observability: Serilog, Prometheus, OpenTelemetry
  - AI engineering: multi-agent orchestration, model routing, eval/judge, guardrails,
    prompt versioning, token/cost control
  - Frontend & scripting: Angular, PowerShell, Python
- **Case study** (mỗi trang): Bối cảnh → Vấn đề → Giải pháp/kiến trúc (sơ đồ) →
  Kết quả (số liệu) → Tech stack.

---

## 4. Hướng thiết kế UI

- **Phong cách:** gọn, kỹ thuật, nhiều khoảng trắng; điểm nhấn là sơ đồ kiến trúc và số liệu.
- **Theme:** sáng/tối theo `prefers-color-scheme` + nút chuyển. Gợi ý màu: nền navy đậm
  (dark) / trắng ngà (light), 1 màu nhấn (teal hoặc amber), không quá 2 màu nhấn.
- **Typography:** 1 font sans (Inter hoặc hệ thống) cho chữ, 1 font mono (JetBrains Mono)
  cho nhãn kỹ thuật, số liệu. Tự host font, `font-display: swap`.
- **Component:**
  - Thẻ số liệu (stat tile)
  - Thẻ dự án có tag công nghệ
  - Timeline kinh nghiệm
  - Sơ đồ kiến trúc SVG (Request → Router → Dispatch → Sandbox → PR) cho case study AI
  - Thanh tiến độ plan: verified / built / planned
  - Chip kỹ năng theo nhóm
- **Responsive:** mobile-first, breakpoints 640 / 1024 px.
- **Accessibility:** tương phản WCAG AA, điều hướng bàn phím, `alt` cho hình, tôn trọng
  `prefers-reduced-motion`.
- **Hiệu năng:** Lighthouse ≥ 95 mọi mục; không JS framework phía client; trang < 200 KB.
- **Print:** stylesheet in riêng để in CV từ trang web, hoặc xuất `cv.pdf`.
- **SEO/Share:** `<title>`, meta description, Open Graph image, JSON-LD `Person`, `sitemap.xml`.

---

## 5. Công nghệ & triển khai

### 5.1 Lựa chọn build

**Angular 21 + prerender tĩnh** (`outputMode: "static"`): mỗi route được render sẵn thành HTML
lúc build nên vẫn tốt cho SEO và chạy được trên GitHub Pages, sau đó Angular hydrate để điều
hướng phía client. Nội dung EN/VI nằm trong file TypeScript, không dùng i18n của Angular.

- Angular 22 cần Node ≥ 24.15; máy local đang Node 24.14 nên dùng Angular 21. Nâng Node rồi
  chạy `ng update @angular/core @angular/cli` để lên 22.
- Bản build kèm khoảng 88 KB JS (nén) cho Angular runtime + router.

### 5.2 Cấu trúc repo

```
src/
  app/
    i18n/         en.ts, vi.ts, types.ts, index.ts (đường dẫn, URL tuyệt đối)
    core/         seo.service.ts (title, meta, canonical, hreflang, JSON-LD)
    layout/       shell, header, footer
    shared/       stat-grid, flow-diagram, plan-progress
    pages/        home/, case-study/, not-found.ts
    app.routes.ts, app.routes.server.ts (prerender), app.config*.ts
  index.html      script chọn theme trước khi vẽ trang
  styles.css      tokens màu/spacing/font + style chung + print
public/           favicon.svg, robots.txt
scripts/          postbuild.mjs (404.html, sitemap.xml), preview.mjs (giả lập GitHub Pages)
.github/workflows/pages.yml
```

### 5.3 Deploy GitHub Pages + domain .cv (đăng ký tại ola.cv)

Giả định domain là `phungkhacha.cv` (trùng tên repo). Đổi lại nếu khác.
ola.cv là nơi đăng ký domain; DNS sửa ở https://ola.cv/dashboard → chọn domain → DNS management.

**Bước 1 — Verify domain trên GitHub (làm trước, chống người khác chiếm domain)**
1. GitHub → avatar → Settings → Pages → **Add a domain** → nhập `phungkhacha.cv`.
2. GitHub đưa 1 bản ghi TXT dạng `_github-pages-challenge-haff0` với một chuỗi mã.
3. Thêm bản ghi đó ở ola.cv (mục 2 bên dưới), quay lại GitHub bấm **Verify**.

**Bước 2 — Thêm bản ghi DNS trên ola.cv**

Xoá trước các bản ghi mặc định / redirect / parking đang trỏ `@` hoặc `www` nơi khác (nếu có).

| Type  | Name                             | Value                     |
|-------|----------------------------------|---------------------------|
| A     | @                                | 185.199.108.153           |
| A     | @                                | 185.199.109.153           |
| A     | @                                | 185.199.110.153           |
| A     | @                                | 185.199.111.153           |
| AAAA  | @                                | 2606:50c0:8000::153       |
| AAAA  | @                                | 2606:50c0:8001::153       |
| AAAA  | @                                | 2606:50c0:8002::153       |
| AAAA  | @                                | 2606:50c0:8003::153       |
| CNAME | www                              | haff0.github.io           |
| TXT   | _github-pages-challenge-haff0    | (mã GitHub đưa ở bước 1)  |

Nếu ola.cv bắt nhập tên đầy đủ thay cho `@`, dùng `phungkhacha.cv`.
DNS lan truyền 6–24 giờ (thường nhanh hơn).

**Bước 3 — Bật Pages cho repo**
1. Repo phải **public** (Pages cho repo private cần gói trả phí). Kiểm tra lại không có file
   nội bộ nào trong repo trước khi chuyển public.
2. Repo → Settings → Pages → Source: **GitHub Actions** (dùng workflow build Angular).
   Nếu làm HTML thuần thì chọn **Deploy from a branch** → `master-cv` / `(root)`.
3. Mục **Custom domain** → nhập `phungkhacha.cv` → Save. GitHub sẽ kiểm tra DNS.
   - Dùng GitHub Actions: domain lấy từ ô Settings này, file `CNAME` không bắt buộc.
   - Deploy from a branch: GitHub tự commit file `CNAME` vào nhánh.
4. Khi DNS check xanh và chứng chỉ đã cấp (vài phút đến vài giờ) → tick **Enforce HTTPS**.
5. Với custom domain, site chạy ở root nên **không** đặt `base` (Angular dùng `<base href="/">`, giữ nguyên).

**Bước 4 — Kiểm tra**
```powershell
Resolve-DnsName phungkhacha.cv -Type A
```
```powershell
Resolve-DnsName www.phungkhacha.cv -Type CNAME
```
- Mở `https://phungkhacha.cv` và `https://www.phungkhacha.cv` (www phải tự chuyển về apex).
- Lỗi thường gặp: "Domain does not resolve" = DNS chưa lan truyền hoặc còn bản ghi cũ;
  HTTPS chưa tick được = chứng chỉ chưa cấp xong, chờ thêm rồi thử lại.

---

## 6. Các giai đoạn

### Phase 0 — Chuẩn bị & làm sạch dữ liệu
- [x] Thêm `.gitignore` chặn 2 file tổng kết (hoặc chuyển chúng ra ngoài repo)
- [x] Chuyển `README.md` sang UTF-8
- [ ] Trả lời các câu hỏi ở mục 7
- [ ] Viết `content/` bản EN đã ẩn danh hoá; review lại không còn tên khách hàng, mã ticket, số PR

### Phase 1 — Design system
- [x] `tokens.css`: màu light/dark, spacing, font scale, radius
- [ ] Wireframe 3 trang: Home (desktop + mobile), Case study, 404
- [ ] Bản mockup trang Home để duyệt hướng nhìn

### Phase 2 — Dựng trang
- [x] Khởi tạo Angular, layout, component ở mục 4
- [x] Trang Home đủ 7 section
- [x] 3 trang case study + sơ đồ SVG
- [x] Bản tiếng Việt `/vi/`
- [x] Print stylesheet / `cv.pdf`

### Phase 3 — Deploy
- [ ] Verify domain trên GitHub (TXT ở ola.cv)
- [ ] Thêm A/AAAA/CNAME trên ola.cv theo bảng mục 5.3
- [ ] Workflow `pages.yml` (đã viết), đặt Custom domain, Enforce HTTPS
- [ ] Kiểm tra redirect `www` / apex

### Phase 4 — Kiểm tra
- [ ] Lighthouse ≥ 95 (mobile + desktop)
- [ ] Kiểm tra tương phản, bàn phím, screen reader cơ bản
- [ ] Kiểm tra OG preview (LinkedIn, Facebook)
- [ ] Rà lần cuối nội dung không lộ thông tin nội bộ

---

## 7. Câu hỏi cần chốt

1. Xác nhận tên domain đã mua ở ola.cv (plan đang giả định `phungkhacha.cv`).
2. Họ tên hiển thị, chức danh mong muốn, số năm kinh nghiệm, công ty và thời gian làm việc.
3. Có được nêu tên công ty / khách hàng không, hay ẩn danh hoàn toàn?
4. Repo `AI-Tool-Management` có public để gắn link không?
5. Thông tin liên hệ công khai (email, LinkedIn, GitHub), có ảnh đại diện không?
6. Cần song ngữ ngay từ đầu, hay EN trước, VI sau?
7. Nhánh deploy: giữ `master-cv` hay tạo `main`?
