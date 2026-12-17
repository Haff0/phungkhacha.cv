import type { Dict } from './types';
import { en } from './en';

// Same structure as en.ts. Technical names stay in English.
export const vi: Dict = {
  lang: 'vi',
  meta: {
    title: 'Phung Khac Ha · Kỹ sư Backend .NET & Điều phối AI Agent',
    description:
      'Kỹ sư backend .NET xây dựng dịch vụ thanh toán, hội viên, bán vé, và bộ công cụ giúp AI coding agent làm việc an toàn trên các hệ thống đó.',
  },
  nav: {
    summary: 'Tóm tắt',
    experience: 'Kinh nghiệm',
    projects: 'Dự án',
    skills: 'Kỹ năng',
    education: 'Học vấn',
    languages: 'Ngoại ngữ',
    contact: 'Liên hệ',
  },
  ui: {
    skip: 'Bỏ qua tới nội dung',
    toggleTheme: 'Chuyển giao diện sáng / tối',
    switchLang: 'EN',
    switchLangLabel: 'View in English',
    viewProjects: 'Xem dự án',
    printCv: 'In / lưu PDF',
    readCaseStudy: 'Xem chi tiết',
    backToProjects: 'Tất cả dự án',
    nextProject: 'Dự án tiếp theo',
    role: 'Vai trò',
    context: 'Bối cảnh',
    problem: 'Mục tiêu',
    approach: 'Những gì tôi xây dựng',
    flow: 'Luồng xử lý',
    highlights: 'Ngoài ra',
    results: 'Kết quả',
    stack: 'Công nghệ',
    progress: 'Tiến độ',
    verified: 'Đã kiểm chứng end-to-end',
    built: 'Đã xong code & test',
    planned: 'Đã lên kế hoạch',
    notFoundTitle: 'Không tìm thấy trang',
    notFoundText: 'Trang bạn tìm không tồn tại hoặc đã được chuyển.',
    goHome: 'Về trang chủ',
    builtWith: 'Xây dựng bằng Angular · chạy trên GitHub Pages',
    downloadPdf: 'In / lưu PDF',
    github: 'GitHub',
    present: 'Hiện tại',
  },
  person: {
    name: en.person.name,
    role: 'Kỹ sư Backend .NET · Điều phối AI Agent',
    location: 'Việt Nam', // TODO(owner): thành phố, nếu muốn hiển thị
    summary: [
      'Kỹ sư backend .NET, vận hành các dịch vụ thanh toán, hội viên và bán vé trên môi trường production: thu tiền định kỳ qua Stripe, background job, migration cơ sở dữ liệu và phát hành.',
      'Xây dựng hệ thống điều phối AI agent dưới kiểm soát kỹ thuật thật sự: chọn model theo việc, thực thi trong sandbox, quét bí mật, phê duyệt của con người và theo dõi chi phí.',
    ],
  },
  projects: [
    {
      ...en.projects[0]!,
      subtitle: 'Nền tảng điều phối các AI coding CLI',
      cvBullets: [
        'Định tuyến yêu cầu coding AI theo độ phức tạp, chạy mỗi CLI trong sandbox riêng và trả về pull request sau bước phê duyệt của con người.',
        'RabbitMQ với Outbox pattern, row-level security của PostgreSQL cho dự án đa tenant, trace OpenTelemetry và báo cáo chi phí theo USD.',
        'Bộ đánh giá 21 golden task với LLM judge, làm cổng kiểm tra trong CI. Hơn 2.200 test .NET, build không cảnh báo.',
      ],
      summary:
        'Nền tảng .NET nhận yêu cầu từ GitHub Issues, Jira hoặc chat, chọn model theo độ phức tạp, chạy AI CLI trong sandbox và trả về pull request — có sẵn ngân sách, audit và phê duyệt của con người.',
      role: 'Tác giả · kiến trúc sư và lập trình chính',
      context:
        'Các AI coding CLI như Claude Code, Codex rất mạnh trên máy cá nhân nhưng khó chạy thành dịch vụ cho cả nhóm: không có hàng đợi chung, không giới hạn chi phí, không có dấu vết audit và không bảo đảm đầu ra đủ an toàn để merge.',
      problem: 'Biến những lần chạy agent tự phát thành một dịch vụ đáng tin cậy mà cả nhóm có thể giao việc, tin tưởng và chi trả được.',
      approach: [
        'Complexity router chọn model và agent cho từng yêu cầu; Director điều phối công việc nhiều agent.',
        'Mỗi CLI chạy trong một sandbox worker riêng; RabbitMQ với Outbox pattern giữ hàng đợi tin cậy.',
        'Guardrail giới hạn file agent được sửa, phát hiện prompt injection và quét secret (khóa, mật khẩu) trong đầu ra trước khi commit.',
        'Cổng phê duyệt của con người cho plan và diff, kèm audit log đầy đủ.',
        'Multi-tenant, cô lập dữ liệu bằng row-level security của PostgreSQL.',
        'Bộ đánh giá 21 golden task với LLM judge, làm cổng kiểm tra trong CI.',
        'Vòng tự sửa khi build/test lỗi, chạy best-of-N, và vòng phản hồi tự xử lý bình luận review trên PR.',
      ],
      flow: [
        'GitHub Issues · Jira · Chat',
        'Complexity router',
        'Director điều phối',
        'AI CLI trong sandbox',
        'Guardrail & quét bí mật',
        'Con người phê duyệt',
        'Pull request',
      ],
      highlights: [
        'Chịu lỗi nhà cung cấp AI: xử lý rate limit, quota và fallback giữa các provider',
        'Chi phí và observability: log có cấu trúc, metric Prometheus, trace OpenTelemetry, báo cáo theo USD',
        'Lưu transcript và artifact của mỗi lần chạy để debug và chạy lại',
        'Pipeline phát hành: SemVer, bốn container image, quét lỗ hổng, staging/production có rollback',
        'Trợ lý chat trên Rocket.Chat gọi AI qua HTTP hoặc CLI',
        'Adapter cho Claude, Codex, Aider, Amazon Q, Ollama và LLM CLI',
      ],
      results: [
        { value: '2.200+', label: 'test .NET đạt, build không cảnh báo' },
        { value: '17', label: 'tính năng kiểm chứng end-to-end trong CI' },
        { value: '25', label: 'tính năng khác đã xong code & test, chờ nghiệm thu thực tế' },
      ],
    },
    {
      ...en.projects[1]!,
      subtitle: 'Một bộ quy trình chung cho mọi công cụ AI coding',
      cvBullets: [
        'Một bộ rule, hook, skill và agent dùng chung cho Claude, Codex, Copilot, Cursor, Gemini và OpenCode.',
        '15 hook chính sách thực thi git qua gateway, database chỉ đọc và ngân sách token, thời gian cho mỗi task.',
        'Quy trình task sáu bước với log riêng và git worktree cô lập; dashboard theo dõi log trực tiếp.',
      ],
      summary:
        'Bộ kit gồm rule, hook, skill và agent giúp Claude, Codex, Copilot, Cursor, Gemini và OpenCode cùng làm việc trên các repo theo cùng quy ước và cùng lớp bảo vệ.',
      role: 'Tác giả',
      context:
        'Mỗi công cụ AI có định dạng cấu hình riêng. Rule lệch nhau giữa các công cụ, agent chạy lệnh git hay database rủi ro, và không ai biết một task tốn bao nhiêu.',
      problem: 'Cho mọi agent một nguồn sự thật duy nhất và thực thi nó bằng cơ chế, thay vì hy vọng prompt được tuân thủ.',
      approach: [
        'Lõi trung lập (rule, hook, skill, agent, tool) tách khỏi cấu hình riêng của dự án, nên kit cài được vào bất kỳ workspace nào.',
        'File entry mỏng cho từng công cụ (AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules…) đều trỏ về cùng một lõi.',
        '15 hook thực thi chính sách: git chỉ qua gateway, database chỉ đọc, không build trực tiếp, chỉ tìm kiếm trong workspace, tự format, ngân sách token và thời gian mỗi lượt.',
        'Quy trình task 6 bước — tiếp nhận, nghiên cứu, đề xuất, sửa, kiểm chứng, bàn giao — có log cho mỗi task và git worktree riêng.',
        'Điều phối agent: một agent giao việc đọc/viết code cho công cụ khác, với registry định tuyến theo cấp và quyền.',
        'Vòng "lessons": biến mỗi lần bị sửa thành một rule ngắn, có cơ chế bắt buộc tuân theo.',
      ],
      flow: [
        'Tiếp nhận task',
        'Worktree riêng',
        'Agent + rule & skill chung',
        'Hook bảo vệ',
        'Build & test nhanh',
        'Commit, PR & cập nhật ticket',
      ],
      highlights: [
        '19 skill: lập kế hoạch, quy trình task, migration, build nhanh, chạy API collection…',
        'Hoàn tất bằng một lệnh: commit, build, push, tạo PR và chuyển ticket sang review',
        'Runs dashboard có log trực tiếp và sơ đồ node cho các lượt orchestrator',
        'Báo cáo token theo task, cùng một đợt đo và cắt giảm token cho mọi quy trình',
        'Kiểm tra thiết lập: tính khả chuyển, cô lập và độ lệch cấu hình giữa các công cụ',
      ],
      results: [
        { value: '6', label: 'công cụ AI coding trên một kit' },
        { value: '15', label: 'hook chính sách' },
        { value: '19', label: 'skill dùng lại được' },
      ],
    },
    {
      ...en.projects[2]!,
      title: 'Backend hội viên, bán vé & bán lẻ',
      subtitle: 'Dịch vụ .NET production cho đơn vị di sản và đường sắt tại Anh',
      cvBullets: [
        'Thanh toán Stripe định kỳ và tự gia hạn, có retry và webhook; sửa các luồng gia hạn có thể trừ tiền thẻ rồi lỗi khi lưu. Tích hợp các cổng thanh toán GlobalPay, Opayo, Shopify và Barclaycard (ePDQ) qua API và callback.',
        'Phụ trách lớn plan hội viên và bán vé cùng phần kho; nhận nhiều cherry-pick kho cho prelive sau khi đồng đội rời đi.',
        'Kiểm tra dữ liệu live và truy vết lỗi trên toàn bộ luồng hội viên–bán vé; review code đồng đội và hỗ trợ sửa lỗi prelive để go-live ít rủi ro.',
      ],
      summary:
        'Tính năng, sửa lỗi, điều tra và hỗ trợ phát hành trên bốn dịch vụ .NET xử lý hội viên, thanh toán, đặt chỗ và kho hàng bán lẻ trên tàu.',
      role: 'Kỹ sư backend · phụ trách task, review code và hỗ trợ prelive',
      context:
        'Nền tảng nhiều khách hàng: API hội viên với thanh toán Stripe định kỳ và Gift Aid, hệ thống bán vé và đặt chỗ, back office kho và bán lẻ cho nhà vận hành tàu, và API cho đối tác.',
      problem: 'Đưa thay đổi an toàn vào hệ thống đang chạy và thu tiền thật, cho nhiều khách hàng trên các nhánh phát hành khác nhau.',
      approach: [
        'Phụ trách: hoàn thành task từ đầu đến cuối và dẫn dắt plan hội viên và bán vé lớn, cùng phần kho liên quan.',
        'Review code: rà soát code và logic của đồng đội trên các dịch vụ, đề xuất hướng làm cho task của họ.',
        'Chất lượng phát hành: chuẩn bị cherry-pick cho prelive, nhận nhiều đợt phát hành kho sau khi đồng đội rời đi, và hỗ trợ sửa lỗi prelive.',
        'Kiểm tra production: xem dữ liệu live và truy vết lỗi dựa trên hiểu biết về toàn bộ hệ thống hội viên và bán vé.',
        'Đổi gói hội viên: mô hình dữ liệu mới cho nâng/hạ cấp, hoãn hạ cấp tới kỳ gia hạn, và job chạy hằng đêm áp các thay đổi đến hạn trước khi thu tiền.',
        'Đúng đắn trong thanh toán: sửa các endpoint gia hạn có thể trừ tiền thẻ rồi lỗi trước khi lưu payment; chuyển tính giá nâng cấp về server.',
        'An toàn dữ liệu: lần ra nguyên nhân mất bản ghi hội viên ở một job dọn dẹp, thu hẹp điều kiện lọc và thêm regression test.',
        'Tách cơ sở dữ liệu chính dùng chung: synonym liên database, cập nhật stored procedure và thứ tự migration giữa các dịch vụ.',
        'Nâng một dịch vụ lên .NET 10 và xử lý các lỗi triển khai đi kèm.',
        'Hỗ trợ phát hành: cherry-pick nhiều ticket và nhánh hotfix theo khách hàng, điều tra pre-live bằng SQL chỉ đọc, cải thiện pipeline deploy.',
      ],
      flow: ['Website · Back office · Thiết bị', 'REST API .NET', 'Hangfire job', 'Stripe', 'Cơ sở dữ liệu SQL', 'CI/CD theo khách hàng'],
      highlights: [
        'Sửa phân bổ Gift Aid cho đúng quy định và xử lý hoàn tiền',
        'Luồng thanh toán định kỳ và tự gia hạn, gồm retry và webhook',
        'Tài liệu nghiệp vụ: quy tắc gia hạn, timeout thanh toán, schema khách hàng 62 bảng',
        'Báo cáo nguyên nhân gốc tách bạch lỗi backend, front-end và phía thiết bị',
      ],
      results: [
        { value: '4', label: 'dịch vụ backend' },
        { value: '40+', label: 'ticket đã hoàn thành hoặc điều tra' },
        { value: '.NET 10', label: 'nâng cấp dịch vụ' },
      ],
    },
  ],
  skills: [
    { group: 'Backend', items: en.skills[0]!.items },
    { group: 'Dữ liệu & messaging', items: en.skills[1]!.items },
    { group: 'Thanh toán', items: en.skills[2]!.items },
    { group: 'DevOps', items: en.skills[3]!.items },
    { group: 'Observability', items: en.skills[4]!.items },
    { group: 'AI engineering', items: en.skills[5]!.items },
    { group: 'Khác', items: en.skills[6]!.items },
  ],
  experience: [
    {
      period: 'Tháng 8/2022 – Hiện tại',
      title: 'Kỹ sư Backend',
      org: 'Công ty phần mềm · nền tảng cho đơn vị di sản và đường sắt tại Anh',
      kind: 'company',
      points: [
        'Xây dựng và duy trì REST API .NET cho hội viên, bán vé và kho trên bốn dịch vụ backend, phục vụ nhiều khách hàng.',
        'Triển khai thanh toán Stripe định kỳ và tự gia hạn, gồm retry, webhook và sửa lỗi ngăn việc trừ tiền khi lưu thất bại; tích hợp các cổng thanh toán GlobalPay, Opayo, Shopify và Barclaycard (ePDQ) qua API và callback.',
        'Thiết kế thay đổi gói hội viên, với job hằng đêm áp các thay đổi đến hạn trước khi thu tiền.',
        'Dẫn dắt việc tách main database dùng chung giữa các dịch vụ và nâng cấp một dịch vụ lên .NET 10.',
        'Hỗ trợ phát hành: cherry-pick và hotfix theo từng khách hàng, điều tra pre-live và cải thiện pipeline deploy.',
      ],
    },
    {
      period: '2026',
      title: 'Tác giả',
      org: 'AI-Tool-Management & AI Workspace Kit',
      kind: 'personal',
      points: [
        'Thiết kế và xây dựng nền tảng .NET chạy AI coding CLI như một dịch vụ có kiểm soát cho cả nhóm, với hơn 2.200 test tự động.',
        'Viết bộ kit giúp sáu công cụ AI coding dùng chung một bộ rule, hook và skill.',
      ],
    },
    {
      period: 'Tháng 11/2021 – Tháng 6/2022',
      title: 'Lập trình viên tự do',
      org: 'Công cụ xử lý mô hình công trình 3D',
      kind: 'freelance',
      points: [
        'Phân tích file công trình 3D (.ifc, .dwf, .xml) và tách mô hình nhà nhiều tầng thành các file nhà một tầng.',
        'Dùng thuật toán để chỉnh sửa các thành phần bên trong mô hình.',
      ],
    },
    {
      period: 'Tháng 11/2021 – Tháng 4/2022',
      title: 'Lập trình viên toàn thời gian',
      org: 'Uni Incubator, FPT',
      kind: 'company',
      points: [
        'Tham gia PhuQuocPhoTo, nền tảng kết nối du khách với nhiếp ảnh gia tại Phú Quốc, và Bean Oi, ứng dụng đặt đồ ăn cho sinh viên FPT.',
        'Xây dựng dịch vụ .NET Core với AutoMapper, dependency injection và migration; chỉnh sửa giao diện bằng React.',
      ],
    },
    {
      period: 'Tháng 5/2021 – Tháng 8/2021',
      title: 'Thực tập sinh lập trình',
      org: 'FPT Software',
      kind: 'company',
      points: [
        'Làm trưởng nhóm thực tập và học framework Spring.',
        'Rèn kỹ năng quản lý nhiều nhóm và giải quyết vấn đề theo nhóm.',
      ],
    },
  ],
  education: [
    {
      period: '2018 – 2022',
      title: 'Cử nhân Kỹ thuật Phần mềm', // TODO(owner): xác nhận tên bằng
      org: 'Đại học FPT · đồ án tốt nghiệp: Ứng dụng quản lý khoản vay sinh viên',
    },
  ],
  kinds: { company: 'Công ty', freelance: 'Freelance', personal: 'Cá nhân' },
  languages: [
    { name: 'Tiếng Việt', level: 'Bản ngữ' },
    { name: 'Tiếng Anh', level: 'TODO' }, // TODO(owner): ví dụ "Làm việc chuyên nghiệp" hoặc điểm IELTS/TOEIC
  ],
  contact: {
    heading: 'Liên hệ',
    text: 'Sẵn sàng nhận vị trí backend, AI engineering và các cơ hội hợp tác.',
    links: en.contact.links,
  },
};
