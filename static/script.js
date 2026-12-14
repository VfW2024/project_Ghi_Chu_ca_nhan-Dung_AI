// /**
//  * NOTEFLOW PRO - PERSONAL NOTE MANAGEMENT APPLICATION
//  * Kiến trúc: State-driven UI + LocalStorage Persistence + Multi-User Auth + AI Assistant
//  */

// const STORAGE_KEYS = {
//   NOTES: "noteflow_notes_v1",
//   CATEGORIES: "noteflow_categories_v1",
//   PREFS: "noteflow_prefs_v1",
//   USERS: "noteflow_users_v1",
//   SESSION: "noteflow_session_v1",
// };

// const NOTE_COLORS = ["default", "blue", "green", "yellow", "purple", "pink"];

// // Hàm hỗ trợ tạo mốc thời gian lùi lại N ngày so với hiện tại (đảm bảo dữ liệu trải dài > 5 ngày)
// function getPastTimestamp(daysAgo, hours = 9, minutes = 0) {
//   const date = new Date();
//   date.setDate(date.getDate() - daysAgo);
//   date.setHours(hours, minutes, 0, 0);
//   return date.toISOString();
// }

// // Danh mục mặc định
// const DEFAULT_CATEGORIES = [
//   { id: "cat_work", name: "Công việc" },
//   { id: "cat_study", name: "Học tập" },
//   { id: "cat_personal", name: "Cá nhân" },
//   { id: "cat_ideas", name: "Ý tưởng" },
// ];

// // 12 Ghi chú cá nhân có ý nghĩa, trải dài 7 ngày (đáp ứng tối thiểu 10 ghi chú & >= 5 ngày)
// const SEED_NOTES = [
//   {
//     id: "note_1",
//     title: "Kế hoạch triển khai dự án Website Q4",
//     content:
//       "1. Chốt wireframe giao diện với khách hàng trước thứ Tư.\n2. Phân chia module Frontend (HTML/CSS/JS) và API.\n3. Kiểm thử hiệu năng trên thiết bị di động và tối ưu SEO.\n4. Chuẩn bị tài liệu hướng dẫn bàn giao.",
//     categoryId: "cat_work",
//     color: "blue",
//     isFavorite: true,
//     isDeleted: false,
//     createdAt: getPastTimestamp(6, 8, 30),
//     updatedAt: getPastTimestamp(6, 14, 15),
//   },
//   {
//     id: "note_2",
//     title: "Lộ trình học JavaScript nâng cao (ES6+)",
//     content:
//       "- Nắm vững Closure, Scope và Execution Context.\n- Thực hành bất đồng bộ với Promise, Async/Await và Fetch API.\n- Tìm hiểu Event Loop và cơ chế quản lý bộ nhớ.\n- Xây dựng 2 dự án thực tế không dùng thư viện ngoài.",
//     categoryId: "cat_study",
//     color: "purple",
//     isFavorite: true,
//     isDeleted: false,
//     createdAt: getPastTimestamp(6, 19, 0),
//     updatedAt: getPastTimestamp(5, 20, 10),
//   },
//   {
//     id: "note_3",
//     title: "Danh sách sách nên đọc trong tháng này",
//     content:
//       "1. Atomic Habits (Thay đổi tí hon, hiệu quả bất ngờ) - James Clear.\n2. Deep Work (Làm ra làm, chơi ra chơi) - Cal Newport.\n3. Thiết kế lấy người dùng làm trung tâm - Don Norman.\nMục tiêu: Đọc ít nhất 25 trang mỗi tối trước khi ngủ.",
//     categoryId: "cat_personal",
//     color: "yellow",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(5, 21, 15),
//     updatedAt: getPastTimestamp(5, 21, 15),
//   },
//   {
//     id: "note_4",
//     title: "Ý tưởng ứng dụng quản lý chi tiêu tối giản",
//     content:
//       "Vấn đề: Các app hiện tại quá nhiều tính năng gây rối.\nGiải pháp:\n- Chỉ mất 3 giây để nhập một khoản chi.\n- Phân tích tỷ lệ Nhu cầu thiết yếu / Mong muốn / Tiết kiệm (quy tắc 50/30/20).\n- Xuất báo cáo PDF cuối tháng.",
//     categoryId: "cat_ideas",
//     color: "green",
//     isFavorite: true,
//     isDeleted: false,
//     createdAt: getPastTimestamp(4, 10, 45),
//     updatedAt: getPastTimestamp(4, 11, 20),
//   },
//   {
//     id: "note_5",
//     title: "Biên bản họp giao ban tuần với team Design",
//     content:
//       "- Thống nhất sử dụng bộ icon Phosphor để đồng bộ độ dày nét.\n- Khoảng cách chuẩn giữa các thẻ card là 20px (Desktop) và 14px (Mobile).\n- Cần bổ sung trạng thái Empty State và Loading Skeleton cho trang tìm kiếm.",
//     categoryId: "cat_work",
//     color: "default",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(4, 15, 0),
//     updatedAt: getPastTimestamp(3, 9, 10),
//   },
//   {
//     id: "note_6",
//     title: "Thực đơn Eat Clean & Tập luyện 5 ngày",
//     content:
//       "Sáng: Yến mạch ngâm qua đêm + sữa hạt + chuối.\nTrưa: 150g ức gà áp chảo, bông cải xanh hấp, 1 bát cơm gạo lứt.\nTối: Salad cá ngừ hoặc trứng luộc, hạn chế tinh bột sau 19h.\nTập luyện: Chạy bộ 30 phút vào thứ 2, 4, 6.",
//     categoryId: "cat_personal",
//     color: "green",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(3, 7, 30),
//     updatedAt: getPastTimestamp(3, 7, 30),
//   },
//   {
//     id: "note_7",
//     title: "Ghi chú thuật toán & Cấu trúc dữ liệu",
//     content:
//       "Độ phức tạp thời gian (Big-O) cần nhớ:\n- Truy cập mảng theo index: O(1)\n- Tìm kiếm nhị phân (Binary Search): O(log n)\n- Sắp xếp nhanh (Quick Sort / Merge Sort): O(n log n)\n- Dùng Hash Map để tối ưu các bài toán tìm kiếm từ O(n²) xuống O(n).",
//     categoryId: "cat_study",
//     color: "blue",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(2, 14, 20),
//     updatedAt: getPastTimestamp(2, 16, 5),
//   },
//   {
//     id: "note_8",
//     title: "Checklist chuẩn bị chuyến du lịch Đà Lạt",
//     content:
//       "- Đặt vé xe giường nằm khứ hồi.\n- Mang theo áo khoác giữ ấm, ô gấp gọn (đề phòng mưa chiều).\n- Sạc dự phòng, tai nghe, thuốc cảm cúm cơ bản.\n- Lịch trình: Săn mây Cầu Đất, cà phê Tùng, hồ Tuyền Lâm.",
//     categoryId: "cat_personal",
//     color: "pink",
//     isFavorite: true,
//     isDeleted: false,
//     createdAt: getPastTimestamp(2, 20, 40),
//     updatedAt: getPastTimestamp(1, 18, 0),
//   },
//   {
//     id: "note_9",
//     title: "Nguyên tắc thiết kế UI/UX hiện đại",
//     content:
//       "1. Phân cấp thị giác rõ ràng (Visual Hierarchy) bằng kích thước và độ đậm nhạt của chữ.\n2. Tận dụng khoảng trắng (Whitespace) để giao diện dễ thở.\n3. Phản hồi tức thì cho mọi hành động của người dùng (Toast, Hover, Active state).",
//     categoryId: "cat_study",
//     color: "purple",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(1, 9, 15),
//     updatedAt: getPastTimestamp(1, 9, 15),
//   },
//   {
//     id: "note_10",
//     title: "Nội dung bài viết chia sẻ kiến thức trên LinkedIn",
//     content:
//       'Chủ đề: "Tại sao lập trình viên nên rèn luyện kỹ năng viết tài liệu?"\n- Viết giúp hệ thống hóa tư duy logic.\n- Giảm 70% thời gian trao đổi lặp lại trong nhóm.\n- Xây dựng thương hiệu cá nhân bền vững.',
//     categoryId: "cat_ideas",
//     color: "yellow",
//     isFavorite: false,
//     isDeleted: false,
//     createdAt: getPastTimestamp(1, 13, 50),
//     updatedAt: getPastTimestamp(0, 8, 20),
//   },
//   {
//     id: "note_11",
//     title: "Mục tiêu công việc trọng tâm hôm nay",
//     content:
//       "- Hoàn thiện ứng dụng Quản lý ghi chú cá nhân NoteFlow.\n- Kiểm tra lại toàn bộ tính năng CRUD, tìm kiếm và lưu trữ LocalStorage.\n- Review code và tối ưu hiệu suất render danh sách.",
//     categoryId: "cat_work",
//     color: "blue",
//     isFavorite: true,
//     isDeleted: false,
//     createdAt: getPastTimestamp(0, 8, 0),
//     updatedAt: getPastTimestamp(0, 10, 30),
//   },
//   {
//     id: "note_12",
//     title: "Ghi chú nháp cũ (Đã chuyển vào thùng rác)",
//     content:
//       "Đây là ghi chú mẫu nằm sẵn trong thùng rác để bạn kiểm tra tính năng Khôi phục (Restore) hoặc Xóa vĩnh viễn.",
//     categoryId: "cat_personal",
//     color: "default",
//     isFavorite: false,
//     isDeleted: true,
//     createdAt: getPastTimestamp(5, 11, 0),
//     updatedAt: getPastTimestamp(2, 10, 0),
//   },
// ];

// // ================= TRẠNG THÁI ỨNG DỤNG (STATE) =================
// let state = {
//   currentUser: null,
//   authMode: "login",
//   aiPendingAction: null,
//   aiPendingResult: "",

//   notes: [],
//   categories: [],
//   currentFilter: "all", // 'all' | 'favorites' | 'trash' | categoryId
//   searchQuery: "",
//   sortBy: "updatedDesc",
//   viewMode: "grid", // 'grid' | 'list'
//   theme: "light",
//   editingNoteId: null,
//   editorColor: "default",
//   editorFavorite: false,
//   editingCategoryId: null,
// };

// let autoSaveTimer = null;

// // ================= KHỞI TẠO ỨNG DỤNG =================
// document.addEventListener("DOMContentLoaded", () => {
//   loadData();
//   applyTheme(state.theme);
//   applyViewMode(state.viewMode);
//   bindEvents();
//   renderAll();
// });

// function loadData() {
//   // 1. Kiểm tra phiên đăng nhập hiện tại
//   const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
//   state.currentUser = savedSession ? JSON.parse(savedSession) : null;

//   // 2. Tạo khóa lưu trữ riêng theo từng user (hoặc _guest)
//   const userKey = state.currentUser ? `_${state.currentUser.id}` : "_guest";

//   // 3. Đọc ghi chú và danh mục của đúng user đó
//   const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES + userKey);
//   const savedCategories = localStorage.getItem(
//     STORAGE_KEYS.CATEGORIES + userKey,
//   );
//   const savedPrefs = localStorage.getItem(STORAGE_KEYS.PREFS);

//   if (savedNotes && savedCategories) {
//     state.notes = JSON.parse(savedNotes);
//     state.categories = JSON.parse(savedCategories);
//   } else {
//     state.notes = [...SEED_NOTES];
//     state.categories = [...DEFAULT_CATEGORIES];
//     saveData();
//   }

//   if (savedPrefs) {
//     const prefs = JSON.parse(savedPrefs);
//     state.viewMode = prefs.viewMode || "grid";
//     state.theme = prefs.theme || "light";
//     state.sortBy = prefs.sortBy || "updatedDesc";
//     document.getElementById("sortSelect").value = state.sortBy;
//   }
// }

// function saveData() {
//   const userKey = state.currentUser ? `_${state.currentUser.id}` : "_guest";
//   localStorage.setItem(
//     STORAGE_KEYS.NOTES + userKey,
//     JSON.stringify(state.notes),
//   );
//   localStorage.setItem(
//     STORAGE_KEYS.CATEGORIES + userKey,
//     JSON.stringify(state.categories),
//   );
// }

// function savePrefs() {
//   localStorage.setItem(
//     STORAGE_KEYS.PREFS,
//     JSON.stringify({
//       viewMode: state.viewMode,
//       theme: state.theme,
//       sortBy: state.sortBy,
//     }),
//   );
// }

// // ================= HỆ THỐNG ĐĂNG NHẬP & ĐĂNG KÝ (AUTH) =================
// function renderUserAuthArea() {
//   const area = document.getElementById("userAuthArea");
//   if (!area) return;

//   if (state.currentUser) {
//     const initial = state.currentUser.name.charAt(0).toUpperCase();
//     area.innerHTML = `
//       <div class="user-profile-pill" style="display:flex;align-items:center;gap:8px;padding:4px 10px;border-radius:99px;background:var(--bg-app);border:1px solid var(--border-color);">
//         <span style="width:26px;height:26px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-weight:700;font-size:0.8rem;">
//           ${escapeHtml(initial)}
//         </span>
//         <span style="font-size:0.86rem;font-weight:600;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
//           ${escapeHtml(state.currentUser.name)}
//         </span>
//         <button type="button" id="logoutBtn" class="icon-btn-sm" title="Đăng xuất" style="color:var(--danger);">
//           <i class="ph-bold ph-sign-out"></i>
//         </button>
//       </div>
//     `;
//     document
//       .getElementById("logoutBtn")
//       .addEventListener("click", handleLogout);
//   } else {
//     area.innerHTML = `
//       <button id="openAuthBtn" class="btn btn-secondary">
//         <i class="ph ph-user"></i> <span>Đăng nhập</span>
//       </button>
//     `;
//     document
//       .getElementById("openAuthBtn")
//       .addEventListener("click", () => openAuthModal("login"));
//   }
// }

// function openAuthModal(mode = "login") {
//   state.authMode = mode;
//   const modal = document.getElementById("authModal");
//   const nameGroup = document.getElementById("nameFieldGroup");
//   const nameInput = document.getElementById("authNameInput");
//   const submitBtn = document.getElementById("authSubmitBtn");

//   document.querySelectorAll(".auth-tab").forEach((tab) => {
//     tab.classList.toggle("active", tab.dataset.tab === mode);
//   });

//   if (mode === "register") {
//     nameGroup.classList.remove("hidden");
//     nameInput.required = true;
//     submitBtn.textContent = "Đăng ký tài khoản";
//   } else {
//     nameGroup.classList.add("hidden");
//     nameInput.required = false;
//     submitBtn.textContent = "Đăng nhập";
//   }

//   document.getElementById("authForm").reset();
//   modal.classList.remove("hidden");
// }

// function handleAuthSubmit(e) {
//   e.preventDefault();
//   const name = document.getElementById("authNameInput").value.trim();
//   const email = document
//     .getElementById("authEmailInput")
//     .value.trim()
//     .toLowerCase();
//   const password = document.getElementById("authPasswordInput").value;

//   const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");

//   if (state.authMode === "register") {
//     if (!name) {
//       showToast("Vui lòng nhập họ và tên!", "warning");
//       return;
//     }
//     if (password.length < 4) {
//       showToast("Mật khẩu phải có ít nhất 4 ký tự!", "warning");
//       return;
//     }
//     if (users.some((u) => u.email === email)) {
//       showToast("Email này đã được đăng ký!", "error");
//       return;
//     }

//     const newUser = {
//       id: "user_" + Date.now(),
//       name,
//       email,
//       password,
//     };
//     users.push(newUser);
//     localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

//     // Tự động đăng nhập sau khi đăng ký
//     const sessionUser = {
//       id: newUser.id,
//       name: newUser.name,
//       email: newUser.email,
//     };
//     localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
//     state.currentUser = sessionUser;
//     state.currentFilter = "all";

//     document.getElementById("authModal").classList.add("hidden");
//     loadData();
//     renderAll();
//     showToast(`Chào mừng ${newUser.name} đến với NoteFlow!`, "success");
//   } else {
//     const found = users.find(
//       (u) => u.email === email && u.password === password,
//     );
//     if (!found) {
//       showToast("Email hoặc mật khẩu không chính xác!", "error");
//       return;
//     }

//     const sessionUser = { id: found.id, name: found.name, email: found.email };
//     localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
//     state.currentUser = sessionUser;
//     state.currentFilter = "all";

//     document.getElementById("authModal").classList.add("hidden");
//     loadData();
//     renderAll();
//     showToast(`Xin chào trở lại, ${found.name}!`, "success");
//   }
// }

// function handleLogout() {
//   showConfirmDialog(
//     "Đăng xuất tài khoản?",
//     "Dữ liệu của bạn đã được lưu an toàn. Bạn sẽ quay về chế độ Khách.",
//     () => {
//       localStorage.removeItem(STORAGE_KEYS.SESSION);
//       state.currentUser = null;
//       state.currentFilter = "all";
//       loadData();
//       renderAll();
//       showToast("Đã đăng xuất thành công", "info");
//     },
//   );
// }

// // ================= TRỢ LÝ TRÍ TUỆ NHÂN TẠO (AI ASSISTANT) =================
// function runAIAssistant(action) {
//   const titleInput = document.getElementById("noteTitleInput");
//   const contentInput = document.getElementById("noteContentInput");
//   const resultBox = document.getElementById("aiResultBox");
//   const outputText = document.getElementById("aiOutputText");

//   const title = titleInput.value.trim();
//   const content = contentInput.value.trim();

//   if (!title && !content) {
//     showToast(
//       "Hãy nhập một ít tiêu đề hoặc nội dung để AI phân tích!",
//       "warning",
//     );
//     return;
//   }

//   resultBox.classList.remove("hidden");
//   outputText.innerHTML = `<span style="color:var(--primary);font-weight:500;"><i class="ph ph-spinner"></i> AI đang phân tích nội dung...</span>`;

//   // Mô phỏng độ trễ xử lý AI mượt mà (450ms)
//   setTimeout(() => {
//     let generated = "";

//     if (action === "summarize") {
//       const lines = content
//         .split(/[\n.!?]+/)
//         .map((s) => s.trim())
//         .filter((s) => s.length > 8);
//       if (lines.length === 0) {
//         generated = `📌 Tóm tắt: ${title || content}`;
//       } else {
//         const topPoints = lines
//           .slice(0, 3)
//           .map((l) => `• ${l}`)
//           .join("\n");
//         generated = `📌 TÓM TẮT Ý CHÍNH:\n${topPoints}`;
//       }
//       state.aiPendingAction = "append";
//     } else if (action === "expand") {
//       const topic = title || content.slice(0, 50);
//       generated =
//         `${content ? content + "\n\n" : ""}--- Gợi ý triển khai chi tiết từ AI ---\n` +
//         `1. Mục tiêu cốt lõi của "${topic}": Xác định rõ kết quả đầu ra và thời hạn hoàn thành.\n` +
//         `2. Các bước thực hiện ưu tiên:\n   - Bước 1: Chuẩn bị tài nguyên và phân tích yêu cầu.\n   - Bước 2: Triển khai từng hạng mục theo mức độ quan trọng.\n   - Bước 3: Kiểm tra, đánh giá và tối ưu hóa kết quả.\n` +
//         `3. Lưu ý quan trọng: Theo dõi tiến độ hằng ngày để tránh dồn việc.`;
//       state.aiPendingAction = "replace";
//     } else if (action === "fix") {
//       // Chuẩn hóa khoảng trắng, viết hoa đầu dòng và thêm dấu chấm cuối câu
//       const fixed = content
//         .split("\n")
//         .map((line) => {
//           let clean = line.trim().replace(/\s+/g, " ");
//           if (!clean) return "";
//           clean = clean.charAt(0).toUpperCase() + clean.slice(1);
//           if (!/[.!?:;]$/.test(clean)) clean += ".";
//           return clean;
//         })
//         .join("\n");
//       generated = fixed || title;
//       state.aiPendingAction = "replace";
//     } else if (action === "auto-tag") {
//       const text = `${title} ${content}`.toLowerCase();
//       let matchedCat = state.categories[0];

//       const rules = [
//         {
//           keywords: [
//             "học",
//             "js",
//             "code",
//             "thuật toán",
//             "sách",
//             "ôn tập",
//             "bài",
//             "lập trình",
//             "react",
//             "python",
//           ],
//           match: "học",
//         },
//         {
//           keywords: [
//             "dự án",
//             "họp",
//             "deadline",
//             "khách hàng",
//             "báo cáo",
//             "công việc",
//             "kpi",
//             "team",
//           ],
//           match: "công việc",
//         },
//         {
//           keywords: [
//             "ý tưởng",
//             "startup",
//             "tính năng",
//             "sáng tạo",
//             "app",
//             "giải pháp",
//             "nội dung",
//           ],
//           match: "ý tưởng",
//         },
//         {
//           keywords: [
//             "du lịch",
//             "ăn",
//             "tập",
//             "sức khỏe",
//             "mua sắm",
//             "gia đình",
//             "cá nhân",
//             "chi tiêu",
//           ],
//           match: "cá nhân",
//         },
//       ];

//       for (const rule of rules) {
//         if (rule.keywords.some((kw) => text.includes(kw))) {
//           const foundCat = state.categories.find((c) =>
//             c.name.toLowerCase().includes(rule.match),
//           );
//           if (foundCat) {
//             matchedCat = foundCat;
//             break;
//           }
//         }
//       }

//       state.aiPendingAction = "category";
//       state.aiPendingResult = matchedCat?.id || "";
//       outputText.innerHTML = `✨ AI đề xuất phân loại ghi chú này vào danh mục: <strong>${escapeHtml(matchedCat?.name || "Mặc định")}</strong>`;
//       return;
//     }

//     state.aiPendingResult = generated;
//     outputText.innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;font-size:0.88rem;margin:0;">${escapeHtml(generated)}</pre>`;
//   }, 450);
// }

// function applyAIResult() {
//   const contentInput = document.getElementById("noteContentInput");
//   const catSelect = document.getElementById("noteCategorySelect");
//   const resultBox = document.getElementById("aiResultBox");

//   if (state.aiPendingAction === "category" && state.aiPendingResult) {
//     catSelect.value = state.aiPendingResult;
//     showToast("Đã chuyển sang danh mục AI gợi ý!", "success");
//   } else if (state.aiPendingAction === "append") {
//     contentInput.value =
//       `${state.aiPendingResult}\n\n${contentInput.value}`.trim();
//     showToast("Đã chèn tóm tắt AI vào đầu ghi chú!", "success");
//   } else if (state.aiPendingAction === "replace") {
//     contentInput.value = state.aiPendingResult;
//     showToast("Đã áp dụng nội dung từ AI!", "success");
//   }

//   resultBox.classList.add("hidden");
//   if (
//     state.editingNoteId ||
//     document.getElementById("noteTitleInput").value.trim()
//   ) {
//     triggerAutoSave();
//   }
// }

// // ================= RENDER GIAO DIỆN =================
// function renderAll() {
//   renderUserAuthArea();
//   renderSidebar();
//   renderNotes();
// }

// function renderSidebar() {
//   const activeNotes = state.notes.filter((n) => !n.isDeleted);
//   const favNotes = activeNotes.filter((n) => n.isFavorite);
//   const trashNotes = state.notes.filter((n) => n.isDeleted);

//   document.getElementById("countAll").textContent = activeNotes.length;
//   document.getElementById("countFavorites").textContent = favNotes.length;
//   document.getElementById("countTrash").textContent = trashNotes.length;

//   document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
//     btn.classList.toggle("active", btn.dataset.filter === state.currentFilter);
//   });

//   const categoryListEl = document.getElementById("categoryList");
//   categoryListEl.innerHTML = "";

//   state.categories.forEach((cat) => {
//     const count = activeNotes.filter((n) => n.categoryId === cat.id).length;
//     const isActive = state.currentFilter === cat.id;

//     const wrapper = document.createElement("div");
//     wrapper.className = "category-item-wrapper";
//     wrapper.innerHTML = `
//       <button class="nav-item ${isActive ? "active" : ""}" data-filter="${cat.id}">
//         <i class="ph ph-folder"></i>
//         <span>${escapeHtml(cat.name)}</span>
//         <span class="badge">${count}</span>
//       </button>
//       <div class="cat-actions">
//         <button class="icon-btn-sm edit-cat-btn" data-id="${cat.id}" title="Đổi tên danh mục">
//           <i class="ph ph-pencil-simple"></i>
//         </button>
//         <button class="icon-btn-sm delete-cat-btn" data-id="${cat.id}" title="Xóa danh mục">
//           <i class="ph ph-trash"></i>
//         </button>
//       </div>
//     `;
//     categoryListEl.appendChild(wrapper);
//   });
// }

// function getFilteredAndSortedNotes() {
//   let list = [];

//   if (state.currentFilter === "trash") {
//     list = state.notes.filter((n) => n.isDeleted);
//   } else {
//     list = state.notes.filter((n) => !n.isDeleted);
//     if (state.currentFilter === "favorites") {
//       list = list.filter((n) => n.isFavorite);
//     } else if (state.currentFilter !== "all") {
//       list = list.filter((n) => n.categoryId === state.currentFilter);
//     }
//   }

//   const query = state.searchQuery.trim().toLowerCase();
//   if (query) {
//     list = list.filter(
//       (n) =>
//         n.title.toLowerCase().includes(query) ||
//         n.content.toLowerCase().includes(query),
//     );
//   }

//   list.sort((a, b) => {
//     switch (state.sortBy) {
//       case "updatedDesc":
//         return new Date(b.updatedAt) - new Date(a.updatedAt);
//       case "createdDesc":
//         return new Date(b.createdAt) - new Date(a.createdAt);
//       case "createdAsc":
//         return new Date(a.createdAt) - new Date(b.createdAt);
//       case "titleAsc":
//         return a.title.localeCompare(b.title, "vi");
//       default:
//         return 0;
//     }
//   });

//   return list;
// }

// function renderNotes() {
//   const notesContainer = document.getElementById("notesContainer");
//   const emptyState = document.getElementById("emptyState");
//   const emptyTrashBtn = document.getElementById("emptyTrashBtn");
//   const notes = getFilteredAndSortedNotes();

//   updateHeaderTitle(notes.length);

//   if (state.currentFilter === "trash" && notes.length > 0) {
//     emptyTrashBtn.classList.remove("hidden");
//   } else {
//     emptyTrashBtn.classList.add("hidden");
//   }

//   if (notes.length === 0) {
//     notesContainer.innerHTML = "";
//     notesContainer.classList.add("hidden");
//     renderEmptyState();
//     emptyState.classList.remove("hidden");
//     return;
//   }

//   emptyState.classList.add("hidden");
//   notesContainer.classList.remove("hidden");
//   notesContainer.innerHTML = "";

//   notes.forEach((note) => {
//     const category = state.categories.find((c) => c.id === note.categoryId);
//     const categoryName = category ? category.name : "Chưa phân loại";
//     const formattedDate = formatDate(note.updatedAt);

//     const card = document.createElement("article");
//     card.className = "note-card";
//     card.dataset.color = note.color || "default";
//     card.dataset.id = note.id;

//     const isTrash = state.currentFilter === "trash";

//     card.innerHTML = `
//       <div class="note-card-body">
//         <div class="note-card-top">
//           <span class="note-category-tag">
//             <i class="ph ph-folder"></i> ${escapeHtml(categoryName)}
//           </span>
//           ${
//             !isTrash
//               ? `
//             <button class="fav-btn ${note.isFavorite ? "active" : ""}" data-action="favorite" title="${note.isFavorite ? "Bỏ yêu thích" : "Yêu thích"}">
//               <i class="${note.isFavorite ? "ph-fill" : "ph"} ph-star"></i>
//             </button>
//           `
//               : ""
//           }
//         </div>
//         <h3 class="note-title">${escapeHtml(note.title || "Ghi chú không tiêu đề")}</h3>
//         <p class="note-preview">${escapeHtml(note.content || "Không có nội dung...")}</p>
//       </div>

//       <div class="note-card-footer">
//         <span class="note-date" title="Cập nhật lần cuối">${formattedDate}</span>
//         <div class="note-actions">
//           ${
//             !isTrash
//               ? `
//             <button class="card-action-btn" data-action="cycle-color" title="Đổi màu thẻ">
//               <i class="ph ph-palette"></i>
//             </button>
//             <button class="card-action-btn" data-action="edit" title="Chỉnh sửa">
//               <i class="ph ph-pencil-simple"></i>
//             </button>
//             <button class="card-action-btn delete" data-action="delete" title="Chuyển vào thùng rác">
//               <i class="ph ph-trash"></i>
//             </button>
//           `
//               : `
//             <button class="card-action-btn restore" data-action="restore" title="Khôi phục ghi chú">
//               <i class="ph ph-arrow-u-up-left"></i>
//             </button>
//             <button class="card-action-btn delete" data-action="permanent-delete" title="Xóa vĩnh viễn">
//               <i class="ph ph-trash"></i>
//             </button>
//           `
//           }
//         </div>
//       </div>
//     `;

//     notesContainer.appendChild(card);
//   });
// }

// function updateHeaderTitle(count) {
//   const titleEl = document.getElementById("currentViewTitle");
//   const countEl = document.getElementById("filteredCountText");

//   if (state.currentFilter === "all") {
//     titleEl.textContent = "Tất cả ghi chú";
//   } else if (state.currentFilter === "favorites") {
//     titleEl.textContent = "Ghi chú yêu thích";
//   } else if (state.currentFilter === "trash") {
//     titleEl.textContent = "Thùng rác";
//   } else {
//     const cat = state.categories.find((c) => c.id === state.currentFilter);
//     titleEl.textContent = cat ? cat.name : "Danh mục";
//   }

//   countEl.textContent = `${count} ghi chú`;
// }

// function renderEmptyState() {
//   const iconEl = document.getElementById("emptyIcon");
//   const titleEl = document.getElementById("emptyTitle");
//   const descEl = document.getElementById("emptyDesc");
//   const btnEl = document.getElementById("emptyActionBtn");

//   if (state.searchQuery.trim() !== "") {
//     iconEl.innerHTML = '<i class="ph ph-magnifying-glass"></i>';
//     titleEl.textContent = "Không tìm thấy kết quả phù hợp";
//     descEl.textContent = `Không có ghi chú nào khớp với từ khóa "${state.searchQuery}".`;
//     btnEl.innerHTML = '<i class="ph ph-x"></i> Xóa bộ lọc tìm kiếm';
//     btnEl.classList.remove("hidden");
//     btnEl.onclick = () => {
//       document.getElementById("searchInput").value = "";
//       state.searchQuery = "";
//       document.getElementById("clearSearchBtn").classList.add("hidden");
//       renderNotes();
//     };
//   } else if (state.currentFilter === "trash") {
//     iconEl.innerHTML = '<i class="ph ph-trash"></i>';
//     titleEl.textContent = "Thùng rác trống";
//     descEl.textContent =
//       "Các ghi chú bạn xóa sẽ xuất hiện tại đây trước khi bị xóa vĩnh viễn.";
//     btnEl.classList.add("hidden");
//   } else if (state.currentFilter === "favorites") {
//     iconEl.innerHTML = '<i class="ph ph-star"></i>';
//     titleEl.textContent = "Chưa có ghi chú yêu thích";
//     descEl.textContent =
//       "Nhấn vào biểu tượng ngôi sao trên thẻ ghi chú để ghim nội dung quan trọng.";
//     btnEl.classList.add("hidden");
//   } else {
//     iconEl.innerHTML = '<i class="ph ph-note-blank"></i>';
//     titleEl.textContent = "Chưa có ghi chú nào ở mục này";
//     descEl.textContent =
//       "Bắt đầu lưu giữ ý tưởng, công việc và kế hoạch của bạn ngay hôm nay.";
//     btnEl.innerHTML = '<i class="ph-bold ph-plus"></i> Tạo ghi chú mới';
//     btnEl.classList.remove("hidden");
//     btnEl.onclick = () => openEditor();
//   }
// }

// // ================= TRÌNH SOẠN THẢO (NOTE EDITOR) =================
// function openEditor(noteId = null) {
//   const modal = document.getElementById("editorModal");
//   const titleInput = document.getElementById("noteTitleInput");
//   const contentInput = document.getElementById("noteContentInput");
//   const catSelect = document.getElementById("noteCategorySelect");
//   const dateInfo = document.getElementById("editorDateInfo");
//   const saveStatus = document.getElementById("saveStatus");

//   // Ẩn hộp kết quả AI cũ mỗi khi mở trình soạn thảo
//   document.getElementById("aiResultBox")?.classList.add("hidden");

//   catSelect.innerHTML = state.categories
//     .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
//     .join("");

//   if (noteId) {
//     const note = state.notes.find((n) => n.id === noteId);
//     if (!note) return;
//     state.editingNoteId = note.id;
//     state.editorColor = note.color || "default";
//     state.editorFavorite = note.isFavorite;

//     titleInput.value = note.title;
//     contentInput.value = note.content;
//     catSelect.value = state.categories.some((c) => c.id === note.categoryId)
//       ? note.categoryId
//       : state.categories[0]?.id || "";
//     dateInfo.textContent = `Cập nhật: ${formatDate(note.updatedAt, true)}`;
//     saveStatus.innerHTML = '<i class="ph ph-check-circle"></i> Đã đồng bộ';
//     saveStatus.className = "save-status saved";
//   } else {
//     state.editingNoteId = null;
//     state.editorColor = "default";
//     state.editorFavorite = state.currentFilter === "favorites";

//     titleInput.value = "";
//     contentInput.value = "";
//     if (!["all", "favorites", "trash"].includes(state.currentFilter)) {
//       catSelect.value = state.currentFilter;
//     }
//     dateInfo.textContent = "Ghi chú mới";
//     saveStatus.innerHTML = '<i class="ph ph-pencil"></i> Đang soạn thảo';
//     saveStatus.className = "save-status";
//   }

//   updateEditorVisuals();
//   modal.classList.remove("hidden");
//   setTimeout(() => titleInput.focus(), 50);
// }

// function updateEditorVisuals() {
//   const dialog = document.getElementById("editorDialog");
//   dialog.dataset.color = state.editorColor;

//   document.querySelectorAll("#editorColorPicker .color-dot").forEach((dot) => {
//     dot.classList.toggle("active", dot.dataset.color === state.editorColor);
//   });

//   const favBtn = document.getElementById("editorFavoriteBtn");
//   favBtn.innerHTML = `<i class="${state.editorFavorite ? "ph-fill" : "ph"} ph-star" style="color: ${state.editorFavorite ? "var(--warning)" : "inherit"}"></i>`;
// }

// function saveCurrentNote(isAutoSave = false) {
//   const title = document.getElementById("noteTitleInput").value.trim();
//   const content = document.getElementById("noteContentInput").value.trim();
//   const categoryId = document.getElementById("noteCategorySelect").value;
//   const saveStatus = document.getElementById("saveStatus");

//   if (!title && !content) {
//     if (!isAutoSave) {
//       showToast("Vui lòng nhập tiêu đề hoặc nội dung ghi chú!", "warning");
//     }
//     return false;
//   }

//   const now = new Date().toISOString();

//   if (state.editingNoteId) {
//     const index = state.notes.findIndex((n) => n.id === state.editingNoteId);
//     if (index !== -1) {
//       state.notes[index] = {
//         ...state.notes[index],
//         title: title || "Ghi chú không tiêu đề",
//         content,
//         categoryId,
//         color: state.editorColor,
//         isFavorite: state.editorFavorite,
//         updatedAt: now,
//       };
//     }
//   } else {
//     const newNote = {
//       id: "note_" + Date.now(),
//       title: title || "Ghi chú không tiêu đề",
//       content,
//       categoryId,
//       color: state.editorColor,
//       isFavorite: state.editorFavorite,
//       isDeleted: false,
//       createdAt: now,
//       updatedAt: now,
//     };
//     state.notes.unshift(newNote);
//     state.editingNoteId = newNote.id;
//   }

//   saveData();
//   renderAll();

//   saveStatus.innerHTML =
//     '<i class="ph-fill ph-check-circle"></i> Đã lưu tự động';
//   saveStatus.className = "save-status saved";
//   document.getElementById("editorDateInfo").textContent =
//     `Cập nhật: ${formatDate(now, true)}`;

//   if (!isAutoSave) {
//     showToast("Đã lưu ghi chú thành công!", "success");
//     closeEditor();
//   }
//   return true;
// }

// function triggerAutoSave() {
//   const saveStatus = document.getElementById("saveStatus");
//   saveStatus.innerHTML = '<i class="ph ph-spinner"></i> Đang lưu...';
//   saveStatus.className = "save-status";

//   clearTimeout(autoSaveTimer);
//   autoSaveTimer = setTimeout(() => {
//     saveCurrentNote(true);
//   }, 700);
// }

// function closeEditor() {
//   clearTimeout(autoSaveTimer);
//   document.getElementById("editorModal").classList.add("hidden");
//   state.editingNoteId = null;
// }

// // ================= CÁC THAO TÁC CRUD & THÙNG RÁC =================
// function toggleFavorite(noteId) {
//   const note = state.notes.find((n) => n.id === noteId);
//   if (!note) return;
//   note.isFavorite = !note.isFavorite;
//   saveData();
//   renderAll();
//   showToast(
//     note.isFavorite ? "Đã thêm vào Yêu thích" : "Đã bỏ khỏi Yêu thích",
//     "success",
//   );
// }

// function cycleNoteColor(noteId) {
//   const note = state.notes.find((n) => n.id === noteId);
//   if (!note) return;
//   const currentIdx = NOTE_COLORS.indexOf(note.color || "default");
//   note.color = NOTE_COLORS[(currentIdx + 1) % NOTE_COLORS.length];
//   note.updatedAt = new Date().toISOString();
//   saveData();
//   renderNotes();
// }

// function moveToTrash(noteId) {
//   const note = state.notes.find((n) => n.id === noteId);
//   if (!note) return;
//   note.isDeleted = true;
//   note.updatedAt = new Date().toISOString();
//   saveData();
//   renderAll();
//   showToast("Đã chuyển ghi chú vào Thùng rác", "warning");
// }

// function restoreFromTrash(noteId) {
//   const note = state.notes.find((n) => n.id === noteId);
//   if (!note) return;
//   note.isDeleted = false;
//   note.updatedAt = new Date().toISOString();
//   saveData();
//   renderAll();
//   showToast("Đã khôi phục ghi chú thành công!", "success");
// }

// function deletePermanently(noteId) {
//   showConfirmDialog(
//     "Xóa ghi chú vĩnh viễn?",
//     "Ghi chú này sẽ bị xóa hoàn toàn và không thể khôi phục lại.",
//     () => {
//       state.notes = state.notes.filter((n) => n.id !== noteId);
//       saveData();
//       renderAll();
//       showToast("Đã xóa vĩnh viễn ghi chú", "error");
//     },
//   );
// }

// function emptyTrash() {
//   showConfirmDialog(
//     "Dọn sạch toàn bộ thùng rác?",
//     "Tất cả ghi chú trong thùng rác sẽ bị xóa vĩnh viễn và không thể khôi phục.",
//     () => {
//       state.notes = state.notes.filter((n) => !n.isDeleted);
//       saveData();
//       renderAll();
//       showToast("Đã dọn sạch thùng rác", "success");
//     },
//   );
// }

// // ================= QUẢN LÝ DANH MỤC (CATEGORIES) =================
// function openCategoryModal(categoryId = null) {
//   const modal = document.getElementById("categoryModal");
//   const titleEl = document.getElementById("categoryModalTitle");
//   const input = document.getElementById("categoryNameInput");

//   state.editingCategoryId = categoryId;
//   if (categoryId) {
//     const cat = state.categories.find((c) => c.id === categoryId);
//     titleEl.textContent = "Đổi tên danh mục";
//     input.value = cat ? cat.name : "";
//   } else {
//     titleEl.textContent = "Thêm danh mục mới";
//     input.value = "";
//   }

//   modal.classList.remove("hidden");
//   setTimeout(() => input.focus(), 50);
// }

// function saveCategory() {
//   const name = document.getElementById("categoryNameInput").value.trim();
//   if (!name) {
//     showToast("Tên danh mục không được để trống!", "warning");
//     return;
//   }

//   if (state.editingCategoryId) {
//     const cat = state.categories.find((c) => c.id === state.editingCategoryId);
//     if (cat) cat.name = name;
//     showToast("Đã cập nhật tên danh mục", "success");
//   } else {
//     const newCat = {
//       id: "cat_" + Date.now(),
//       name,
//     };
//     state.categories.push(newCat);
//     showToast("Đã tạo danh mục mới", "success");
//   }

//   saveData();
//   renderAll();
//   document.getElementById("categoryModal").classList.add("hidden");
// }

// function deleteCategory(categoryId) {
//   if (state.categories.length <= 1) {
//     showToast("Cần giữ lại ít nhất một danh mục!", "warning");
//     return;
//   }

//   const cat = state.categories.find((c) => c.id === categoryId);
//   showConfirmDialog(
//     `Xóa danh mục "${cat?.name}"?`,
//     "Các ghi chú thuộc danh mục này sẽ không bị xóa mà được chuyển sang danh mục mặc định.",
//     () => {
//       state.categories = state.categories.filter((c) => c.id !== categoryId);
//       const fallbackCatId = state.categories[0].id;
//       state.notes.forEach((n) => {
//         if (n.categoryId === categoryId) n.categoryId = fallbackCatId;
//       });

//       if (state.currentFilter === categoryId) {
//         state.currentFilter = "all";
//       }

//       saveData();
//       renderAll();
//       showToast("Đã xóa danh mục", "success");
//     },
//   );
// }

// // ================= GIAO DIỆN & TIỆN ÍCH (UI/UX) =================
// function applyTheme(theme) {
//   state.theme = theme;
//   document.documentElement.setAttribute("data-theme", theme);
//   const icon = document.getElementById("themeIcon");
//   icon.className = theme === "dark" ? "ph ph-sun" : "ph ph-moon";
//   savePrefs();
// }

// function applyViewMode(mode) {
//   state.viewMode = mode;
//   const container = document.getElementById("notesContainer");
//   const icon = document.getElementById("viewIcon");

//   if (mode === "list") {
//     container.classList.remove("notes-grid");
//     container.classList.add("notes-list");
//     icon.className = "ph ph-list-dashes";
//   } else {
//     container.classList.remove("notes-list");
//     container.classList.add("notes-grid");
//     icon.className = "ph ph-squares-four";
//   }
//   savePrefs();
// }

// function showConfirmDialog(title, message, onConfirm) {
//   const modal = document.getElementById("confirmModal");
//   document.getElementById("confirmTitle").textContent = title;
//   document.getElementById("confirmMessage").textContent = message;

//   const okBtn = document.getElementById("confirmOkBtn");
//   const cancelBtn = document.getElementById("confirmCancelBtn");

//   const cleanup = () => {
//     modal.classList.add("hidden");
//     okBtn.onclick = null;
//     cancelBtn.onclick = null;
//   };

//   okBtn.onclick = () => {
//     cleanup();
//     onConfirm();
//   };
//   cancelBtn.onclick = cleanup;

//   modal.classList.remove("hidden");
// }

// function showToast(message, type = "info") {
//   const container = document.getElementById("toastContainer");
//   const toast = document.createElement("div");
//   toast.className = `toast ${type}`;

//   let iconClass = "ph-info";
//   if (type === "success") iconClass = "ph-check-circle";
//   if (type === "error") iconClass = "ph-warning-circle";
//   if (type === "warning") iconClass = "ph-warning";

//   toast.innerHTML = `<i class="ph-fill ${iconClass}"></i><span>${escapeHtml(message)}</span>`;
//   container.appendChild(toast);

//   setTimeout(() => {
//     toast.style.opacity = "0";
//     toast.style.transform = "translateX(20px)";
//     toast.style.transition = "all 0.2s ease";
//     setTimeout(() => toast.remove(), 220);
//   }, 2800);
// }

// function formatDate(isoString, includeTime = false) {
//   const date = new Date(isoString);
//   const day = String(date.getDate()).padStart(2, "0");
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const year = date.getFullYear();

//   if (!includeTime) return `${day}/${month}/${year}`;

//   const hours = String(date.getHours()).padStart(2, "0");
//   const mins = String(date.getMinutes()).padStart(2, "0");
//   return `${hours}:${mins} - ${day}/${month}/${year}`;
// }

// function escapeHtml(str) {
//   if (!str) return "";
//   return str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// }

// // ================= GẮN SỰ KIỆN (EVENT LISTENERS) =================
// function bindEvents() {
//   // Navbar Actions
//   document.getElementById("logoBtn").addEventListener("click", () => {
//     state.currentFilter = "all";
//     renderAll();
//   });

//   document
//     .getElementById("newNoteBtn")
//     .addEventListener("click", () => openEditor());

//   document.getElementById("viewToggleBtn").addEventListener("click", () => {
//     applyViewMode(state.viewMode === "grid" ? "list" : "grid");
//   });

//   document.getElementById("themeToggleBtn").addEventListener("click", () => {
//     applyTheme(state.theme === "light" ? "dark" : "light");
//   });

//   document.getElementById("settingsBtn").addEventListener("click", () => {
//     document.getElementById("settingsModal").classList.remove("hidden");
//   });

//   // Auth Modal & Form Events
//   document.querySelectorAll(".auth-tab").forEach((tab) => {
//     tab.addEventListener("click", () => openAuthModal(tab.dataset.tab));
//   });
//   document
//     .getElementById("authForm")
//     ?.addEventListener("submit", handleAuthSubmit);

//   // AI Toolbar Events
//   document.querySelectorAll(".ai-chip").forEach((chip) => {
//     chip.addEventListener("click", () => runAIAssistant(chip.dataset.ai));
//   });
//   document
//     .getElementById("aiApplyBtn")
//     ?.addEventListener("click", applyAIResult);
//   document.getElementById("aiDiscardBtn")?.addEventListener("click", () => {
//     document.getElementById("aiResultBox").classList.add("hidden");
//   });

//   // Mobile Sidebar Toggle
//   const sidebar = document.getElementById("sidebar");
//   const overlay = document.getElementById("sidebarOverlay");
//   const closeMobileSidebar = () => {
//     sidebar.classList.remove("open");
//     overlay.classList.remove("active");
//   };

//   document.getElementById("menuToggleBtn").addEventListener("click", () => {
//     sidebar.classList.toggle("open");
//     overlay.classList.toggle("active");
//   });
//   overlay.addEventListener("click", closeMobileSidebar);

//   // Search
//   const searchInput = document.getElementById("searchInput");
//   const clearSearchBtn = document.getElementById("clearSearchBtn");

//   searchInput.addEventListener("input", (e) => {
//     state.searchQuery = e.target.value;
//     clearSearchBtn.classList.toggle("hidden", state.searchQuery.length === 0);
//     renderNotes();
//   });

//   clearSearchBtn.addEventListener("click", () => {
//     searchInput.value = "";
//     state.searchQuery = "";
//     clearSearchBtn.classList.add("hidden");
//     searchInput.focus();
//     renderNotes();
//   });

//   // Sort
//   document.getElementById("sortSelect").addEventListener("change", (e) => {
//     state.sortBy = e.target.value;
//     savePrefs();
//     renderNotes();
//   });

//   // Sidebar Navigation & Categories
//   document.querySelector(".sidebar-nav").addEventListener("click", (e) => {
//     const editCatBtn = e.target.closest(".edit-cat-btn");
//     if (editCatBtn) {
//       e.stopPropagation();
//       openCategoryModal(editCatBtn.dataset.id);
//       return;
//     }

//     const deleteCatBtn = e.target.closest(".delete-cat-btn");
//     if (deleteCatBtn) {
//       e.stopPropagation();
//       deleteCategory(deleteCatBtn.dataset.id);
//       return;
//     }

//     const navItem = e.target.closest(".nav-item");
//     if (navItem && navItem.dataset.filter) {
//       state.currentFilter = navItem.dataset.filter;
//       renderAll();
//       closeMobileSidebar();
//     }
//   });

//   document
//     .getElementById("addCategoryBtn")
//     .addEventListener("click", () => openCategoryModal());
//   document
//     .getElementById("saveCategoryBtn")
//     .addEventListener("click", saveCategory);
//   document
//     .getElementById("categoryNameInput")
//     .addEventListener("keydown", (e) => {
//       if (e.key === "Enter") saveCategory();
//     });

//   // Empty Trash
//   document
//     .getElementById("emptyTrashBtn")
//     .addEventListener("click", emptyTrash);

//   // Note Cards Interactions
//   document.getElementById("notesContainer").addEventListener("click", (e) => {
//     const card = e.target.closest(".note-card");
//     if (!card) return;
//     const noteId = card.dataset.id;

//     const actionBtn = e.target.closest("[data-action]");
//     if (actionBtn) {
//       e.stopPropagation();
//       const action = actionBtn.dataset.action;
//       if (action === "favorite") toggleFavorite(noteId);
//       else if (action === "cycle-color") cycleNoteColor(noteId);
//       else if (action === "edit") openEditor(noteId);
//       else if (action === "delete") moveToTrash(noteId);
//       else if (action === "restore") restoreFromTrash(noteId);
//       else if (action === "permanent-delete") deletePermanently(noteId);
//       return;
//     }

//     if (state.currentFilter !== "trash") {
//       openEditor(noteId);
//     } else {
//       showToast("Khôi phục ghi chú trước khi chỉnh sửa!", "info");
//     }
//   });

//   // Editor Events
//   document
//     .getElementById("closeEditorBtn")
//     .addEventListener("click", closeEditor);
//   document
//     .getElementById("saveNoteBtn")
//     .addEventListener("click", () => saveCurrentNote(false));

//   document.getElementById("editorFavoriteBtn").addEventListener("click", () => {
//     state.editorFavorite = !state.editorFavorite;
//     updateEditorVisuals();
//     if (state.editingNoteId) triggerAutoSave();
//   });

//   document
//     .getElementById("editorColorPicker")
//     .addEventListener("click", (e) => {
//       const dot = e.target.closest(".color-dot");
//       if (!dot) return;
//       state.editorColor = dot.dataset.color;
//       updateEditorVisuals();
//       if (state.editingNoteId) triggerAutoSave();
//     });

//   // Auto-save khi gõ nội dung
//   ["noteTitleInput", "noteContentInput", "noteCategorySelect"].forEach((id) => {
//     document.getElementById(id).addEventListener("input", () => {
//       if (
//         state.editingNoteId ||
//         document.getElementById("noteTitleInput").value.trim()
//       ) {
//         triggerAutoSave();
//       }
//     });
//   });

//   // Close Modal Buttons
//   document.querySelectorAll(".close-modal-btn").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       document.getElementById(btn.dataset.target).classList.add("hidden");
//     });
//   });

//   // Reset Demo Data
//   document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
//     document.getElementById("settingsModal").classList.add("hidden");
//     showConfirmDialog(
//       "Khôi phục dữ liệu mẫu?",
//       "Dữ liệu hiện tại sẽ được thay thế bằng 12 ghi chú mẫu ban đầu.",
//       () => {
//         state.notes = [...SEED_NOTES];
//         state.categories = [...DEFAULT_CATEGORIES];
//         state.currentFilter = "all";
//         saveData();
//         renderAll();
//         showToast("Đã khôi phục 12 ghi chú mẫu!", "success");
//       },
//     );
//   });

//   // Keyboard Shortcuts
//   document.addEventListener("keydown", (e) => {
//     if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
//       e.preventDefault();
//       searchInput.focus();
//     }
//     if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === "n") {
//       e.preventDefault();
//       openEditor();
//     }
//     if (e.key === "Escape") {
//       closeEditor();
//       document.getElementById("categoryModal").classList.add("hidden");
//       document.getElementById("confirmModal").classList.add("hidden");
//       document.getElementById("settingsModal").classList.add("hidden");
//       document.getElementById("authModal")?.classList.add("hidden");
//     }
//   });
// }
/**
 * NOTEFLOW PRO - GOOGLE KEEP EDITION
 * Kiến trúc: State-driven UI + LocalStorage + Multi-User Auth + AI + Drag & Drop Labels/Cards
 */

/**
 * NOTEFLOW PRO - GOOGLE KEEP EDITION (FIXED FULL EVENTS)
 */

const STORAGE_KEYS = {
  NOTES: "noteflow_notes_v2",
  CATEGORIES: "noteflow_categories_v2",
  PREFS: "noteflow_prefs_v2",
  USERS: "noteflow_users_v1",
  SESSION: "noteflow_session_v1",
};

const NOTE_COLORS = ["default", "blue", "green", "yellow", "purple", "pink"];

function getPastTimestamp(daysAgo, hours = 9, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

const DEFAULT_CATEGORIES = [
  { id: "cat_work", name: "Công việc" },
  { id: "cat_study", name: "Học tập" },
  { id: "cat_personal", name: "Cá nhân" },
  { id: "cat_ideas", name: "Ý tưởng" },
];

const SEED_NOTES = [
  {
    id: "note_1",
    title: "Kế hoạch triển khai dự án Website Q4",
    content:
      "1. Chốt wireframe giao diện với khách hàng trước thứ Tư.\n2. Phân chia module Frontend (HTML/CSS/JS) và API.\n3. Kiểm thử hiệu năng trên thiết bị di động và tối ưu SEO.",
    isChecklist: false,
    checklist: [],
    labelIds: ["cat_work"],
    color: "yellow",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    order: 0,
    createdAt: getPastTimestamp(6, 8, 30),
    updatedAt: getPastTimestamp(6, 14, 15),
  },
  {
    id: "note_2",
    title: "Lộ trình học JavaScript nâng cao (ES6+)",
    content: "",
    isChecklist: true,
    checklist: [
      {
        id: "chk_1",
        text: "Nắm vững Closure, Scope và Execution Context",
        done: true,
      },
      {
        id: "chk_2",
        text: "Thực hành Promise, Async/Await và Fetch API",
        done: true,
      },
      {
        id: "chk_3",
        text: "Tìm hiểu Event Loop và quản lý bộ nhớ",
        done: false,
      },
      {
        id: "chk_4",
        text: "Xây dựng 2 dự án thực tế không dùng thư viện",
        done: false,
      },
    ],
    labelIds: ["cat_study", "cat_work"],
    color: "purple",
    isPinned: true,
    isArchived: false,
    isDeleted: false,
    order: 1,
    createdAt: getPastTimestamp(6, 19, 0),
    updatedAt: getPastTimestamp(5, 20, 10),
  },
  {
    id: "note_3",
    title: "Danh sách sách nên đọc trong tháng này",
    content:
      "1. Atomic Habits - James Clear.\n2. Deep Work - Cal Newport.\n3. Thiết kế lấy người dùng làm trung tâm - Don Norman.",
    isChecklist: false,
    checklist: [],
    labelIds: ["cat_personal"],
    color: "blue",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    order: 2,
    createdAt: getPastTimestamp(5, 21, 15),
    updatedAt: getPastTimestamp(5, 21, 15),
  },
  {
    id: "note_4",
    title: "Ý tưởng ứng dụng quản lý chi tiêu tối giản",
    content:
      "Giải pháp:\n- Chỉ mất 3 giây để nhập một khoản chi.\n- Phân tích tỷ lệ theo quy tắc 50/30/20.\n- Xuất báo cáo PDF cuối tháng.",
    isChecklist: false,
    checklist: [],
    labelIds: ["cat_ideas", "cat_personal"],
    color: "green",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    order: 3,
    createdAt: getPastTimestamp(4, 10, 45),
    updatedAt: getPastTimestamp(4, 11, 20),
  },
  {
    id: "note_8",
    title: "Checklist chuẩn bị chuyến du lịch Đà Lạt",
    content: "",
    isChecklist: true,
    checklist: [
      { id: "chk_5", text: "Đặt vé xe giường nằm khứ hồi", done: true },
      {
        id: "chk_6",
        text: "Mang theo áo khoác giữ ấm, ô gấp gọn",
        done: false,
      },
      {
        id: "chk_7",
        text: "Sạc dự phòng, tai nghe, thuốc cảm cơ bản",
        done: false,
      },
    ],
    labelIds: ["cat_personal"],
    color: "pink",
    isPinned: false,
    isArchived: false,
    isDeleted: false,
    order: 4,
    createdAt: getPastTimestamp(2, 20, 40),
    updatedAt: getPastTimestamp(1, 18, 0),
  },
  {
    id: "note_12",
    title: "Ghi chú nháp cũ (Trong thùng rác)",
    content: "Ghi chú mẫu để kiểm tra tính năng Khôi phục hoặc Xóa vĩnh viễn.",
    isChecklist: false,
    checklist: [],
    labelIds: ["cat_personal"],
    color: "default",
    isPinned: false,
    isArchived: false,
    isDeleted: true,
    order: 5,
    createdAt: getPastTimestamp(5, 11, 0),
    updatedAt: getPastTimestamp(2, 10, 0),
  },
];

let state = {
  currentUser: null,
  authMode: "login",
  aiPendingAction: null,
  aiPendingResult: "",

  notes: [],
  categories: [],
  currentFilter: "all",
  searchQuery: "",
  sortBy: "custom",
  viewMode: "grid",
  theme: "light",

  editingNoteId: null,
  editorColor: "default",
  editorPinned: false,
  editingCategoryId: null,

  draggedNoteId: null,
  draggedLabelId: null,
  openMenuNoteId: null,
  showLabelPickerForNoteId: null,
};

let autoSaveTimer = null;

// ================= KHỞI TẠO =================
document.addEventListener("DOMContentLoaded", () => {
  injectQuickNoteBar();
  injectArchiveNav();
  loadData();
  applyTheme(state.theme);
  applyViewMode(state.viewMode);
  bindAllEvents();
  renderAll();
});

function loadData() {
  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  state.currentUser = savedSession ? JSON.parse(savedSession) : null;
  const userKey = state.currentUser ? `_${state.currentUser.id}` : "_guest";

  const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES + userKey);
  const savedCategories = localStorage.getItem(
    STORAGE_KEYS.CATEGORIES + userKey,
  );
  const savedPrefs = localStorage.getItem(STORAGE_KEYS.PREFS);

  if (savedNotes && savedCategories) {
    state.notes = JSON.parse(savedNotes).map((n, idx) => ({
      ...n,
      labelIds: n.labelIds || (n.categoryId ? [n.categoryId] : []),
      isPinned: n.isPinned ?? n.isFavorite ?? false,
      isArchived: n.isArchived ?? false,
      isChecklist: n.isChecklist ?? false,
      checklist: n.checklist ?? [],
      order: n.order ?? idx,
    }));
    state.categories = JSON.parse(savedCategories);
  } else {
    state.notes = [...SEED_NOTES];
    state.categories = [...DEFAULT_CATEGORIES];
    saveData();
  }

  if (savedPrefs) {
    const prefs = JSON.parse(savedPrefs);
    state.viewMode = prefs.viewMode || "grid";
    state.theme = prefs.theme || "light";
    state.sortBy = prefs.sortBy || "custom";
    const sortEl = document.getElementById("sortSelect");
    if (sortEl) {
      if (![...sortEl.options].some((o) => o.value === "custom")) {
        sortEl.insertAdjacentHTML(
          "afterbegin",
          `<option value="custom">Thứ tự kéo thả (Keep)</option>`,
        );
      }
      sortEl.value = state.sortBy;
    }
  }
}

function saveData() {
  const userKey = state.currentUser ? `_${state.currentUser.id}` : "_guest";
  localStorage.setItem(
    STORAGE_KEYS.NOTES + userKey,
    JSON.stringify(state.notes),
  );
  localStorage.setItem(
    STORAGE_KEYS.CATEGORIES + userKey,
    JSON.stringify(state.categories),
  );
}

function savePrefs() {
  localStorage.setItem(
    STORAGE_KEYS.PREFS,
    JSON.stringify({
      viewMode: state.viewMode,
      theme: state.theme,
      sortBy: state.sortBy,
    }),
  );
}

// ================= TỰ ĐỘNG CHÈN UI GOOGLE KEEP =================
function injectArchiveNav() {
  const trashNav = document.querySelector('.nav-item[data-filter="trash"]');
  if (trashNav && !document.querySelector('.nav-item[data-filter="archive"]')) {
    const archiveBtn = document.createElement("button");
    archiveBtn.className = "nav-item";
    archiveBtn.dataset.filter = "archive";
    archiveBtn.innerHTML = `
      <i class="ph ph-archive-box"></i>
      <span>Lưu trữ</span>
      <span class="badge" id="countArchive">0</span>
    `;
    trashNav.parentNode.insertBefore(archiveBtn, trashNav);
  }
}

function injectQuickNoteBar() {
  const notesContainer = document.getElementById("notesContainer");
  if (!notesContainer || document.getElementById("quickNoteWrapper")) return;

  const wrapper = document.createElement("div");
  wrapper.id = "quickNoteWrapper";
  wrapper.className = "quick-note-wrapper";
  wrapper.innerHTML = `
    <div id="quickNoteCollapsed" class="quick-note-collapsed">
      <span>Ghi chú...</span>
      <div style="display:flex;gap:12px;font-size:1.2rem;">
        <button type="button" id="quickChecklistTrigger" class="icon-btn-sm" title="Danh sách mới">
          <i class="ph ph-check-square"></i>
        </button>
      </div>
    </div>
    <div id="quickNoteExpanded" class="quick-note-expanded hidden">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <input type="text" id="quickTitleInput" placeholder="Tiêu đề" />
        <button type="button" id="quickPinBtn" class="icon-btn-sm" title="Ghim ghi chú">
          <i class="ph ph-push-pin"></i>
        </button>
      </div>
      <textarea id="quickContentInput" rows="3" placeholder="Tạo ghi chú..."></textarea>
      <div id="quickChecklistBox" class="hidden" style="display:flex;flex-direction:column;gap:6px;"></div>
      <div class="quick-note-footer">
        <div style="display:flex;gap:6px;align-items:center;">
          ${NOTE_COLORS.map(
            (c) =>
              `<button type="button" class="color-dot quick-color-dot" data-color="${c}" title="Màu ${c}"></button>`,
          ).join("")}
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" id="quickCancelBtn" class="btn btn-secondary btn-sm">Hủy</button>
          <button type="button" id="quickSaveCloseBtn" class="btn btn-primary btn-sm">Lưu & Đóng</button>
        </div>
      </div>
    </div>
  `;
  notesContainer.parentNode.insertBefore(wrapper, notesContainer);

  let quickPinned = false;
  let quickColor = "default";
  let quickIsChecklist = false;

  const collapsed = document.getElementById("quickNoteCollapsed");
  const expanded = document.getElementById("quickNoteExpanded");
  const titleInput = document.getElementById("quickTitleInput");
  const contentInput = document.getElementById("quickContentInput");
  const checklistBox = document.getElementById("quickChecklistBox");

  const resetQuick = () => {
    titleInput.value = "";
    contentInput.value = "";
    checklistBox.innerHTML = "";
    quickPinned = false;
    quickColor = "default";
    wrapper.removeAttribute("data-color");
    expanded.classList.add("hidden");
    collapsed.classList.remove("hidden");
  };

  const openQuick = (asChecklist = false) => {
    collapsed.classList.add("hidden");
    expanded.classList.remove("hidden");
    quickIsChecklist = asChecklist;
    if (asChecklist) {
      contentInput.classList.add("hidden");
      checklistBox.classList.remove("hidden");
      checklistBox.innerHTML = `<input type="text" class="quick-chk-input" placeholder="+ Mục danh sách (nhấn Enter để thêm)..." />`;
    } else {
      contentInput.classList.remove("hidden");
      checklistBox.classList.add("hidden");
    }
    titleInput.focus();
  };

  collapsed.addEventListener("click", (e) => {
    openQuick(Boolean(e.target.closest("#quickChecklistTrigger")));
  });

  checklistBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.classList.contains("quick-chk-input")) {
      e.preventDefault();
      if (!e.target.value.trim()) return;
      const newInput = document.createElement("input");
      newInput.type = "text";
      newInput.className = "quick-chk-input";
      newInput.placeholder = "+ Mục tiếp theo...";
      checklistBox.appendChild(newInput);
      newInput.focus();
    }
  });

  document.getElementById("quickPinBtn").addEventListener("click", (e) => {
    quickPinned = !quickPinned;
    e.currentTarget.innerHTML = `<i class="${quickPinned ? "ph-fill" : "ph"} ph-push-pin" style="color:${quickPinned ? "var(--primary)" : "inherit"}"></i>`;
  });

  wrapper.querySelectorAll(".quick-color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      quickColor = dot.dataset.color;
      wrapper.dataset.color = quickColor;
    });
  });

  document
    .getElementById("quickCancelBtn")
    .addEventListener("click", resetQuick);

  document.getElementById("quickSaveCloseBtn").addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const checklistItems = [
      ...checklistBox.querySelectorAll(".quick-chk-input"),
    ]
      .map((inp) => inp.value.trim())
      .filter(Boolean)
      .map((text, i) => ({ id: "chk_" + Date.now() + i, text, done: false }));

    if (title || content || checklistItems.length > 0) {
      const now = new Date().toISOString();
      const activeLabel = !["all", "favorites", "archive", "trash"].includes(
        state.currentFilter,
      )
        ? [state.currentFilter]
        : [];

      state.notes.unshift({
        id: "note_" + Date.now(),
        title: title || "",
        content: quickIsChecklist ? "" : content,
        isChecklist: quickIsChecklist,
        checklist: checklistItems,
        labelIds: activeLabel,
        color: quickColor,
        isPinned: quickPinned || state.currentFilter === "favorites",
        isArchived: false,
        isDeleted: false,
        order: -1,
        createdAt: now,
        updatedAt: now,
      });
      normalizeOrders();
      saveData();
      renderAll();
      showToast("Đã thêm ghi chú nhanh!", "success");
    }
    resetQuick();
  });
}

// ================= AUTH SYSTEM =================
function renderUserAuthArea() {
  const area = document.getElementById("userAuthArea");
  if (!area) return;

  if (state.currentUser) {
    const initial = state.currentUser.name.charAt(0).toUpperCase();
    area.innerHTML = `
      <div class="user-profile-pill" style="display:flex;align-items:center;gap:8px;padding:4px 10px;border-radius:99px;background:var(--bg-app);border:1px solid var(--border-color);">
        <span style="width:26px;height:26px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-weight:700;font-size:0.8rem;">
          ${escapeHtml(initial)}
        </span>
        <span style="font-size:0.86rem;font-weight:600;max-width:110px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
          ${escapeHtml(state.currentUser.name)}
        </span>
        <button type="button" id="logoutBtn" class="icon-btn-sm" title="Đăng xuất" style="color:var(--danger);">
          <i class="ph-bold ph-sign-out"></i>
        </button>
      </div>
    `;
    document
      .getElementById("logoutBtn")
      ?.addEventListener("click", handleLogout);
  } else {
    area.innerHTML = `
      <button id="openAuthBtn" class="btn btn-secondary">
        <i class="ph ph-user"></i> <span>Đăng nhập</span>
      </button>
    `;
    document
      .getElementById("openAuthBtn")
      ?.addEventListener("click", () => openAuthModal("login"));
  }
}

function openAuthModal(mode = "login") {
  state.authMode = mode;
  const modal = document.getElementById("authModal");
  if (!modal) return;
  const nameGroup = document.getElementById("nameFieldGroup");
  const nameInput = document.getElementById("authNameInput");
  const submitBtn = document.getElementById("authSubmitBtn");

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === mode);
  });

  if (mode === "register") {
    nameGroup?.classList.remove("hidden");
    if (nameInput) nameInput.required = true;
    if (submitBtn) submitBtn.textContent = "Đăng ký tài khoản";
  } else {
    nameGroup?.classList.add("hidden");
    if (nameInput) nameInput.required = false;
    if (submitBtn) submitBtn.textContent = "Đăng nhập";
  }

  document.getElementById("authForm")?.reset();
  modal.classList.remove("hidden");
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("authNameInput")?.value.trim() || "";
  const email =
    document.getElementById("authEmailInput")?.value.trim().toLowerCase() || "";
  const password = document.getElementById("authPasswordInput")?.value || "";
  const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");

  if (state.authMode === "register") {
    if (!name) return showToast("Vui lòng nhập họ và tên!", "warning");
    if (password.length < 4)
      return showToast("Mật khẩu phải có ít nhất 4 ký tự!", "warning");
    if (users.some((u) => u.email === email))
      return showToast("Email này đã được đăng ký!", "error");

    const newUser = { id: "user_" + Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
    state.currentUser = sessionUser;
    state.currentFilter = "all";
    document.getElementById("authModal")?.classList.add("hidden");
    loadData();
    renderAll();
    showToast(`Chào mừng ${newUser.name} đến với NoteFlow!`, "success");
  } else {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found)
      return showToast("Email hoặc mật khẩu không chính xác!", "error");

    const sessionUser = { id: found.id, name: found.name, email: found.email };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
    state.currentUser = sessionUser;
    state.currentFilter = "all";
    document.getElementById("authModal")?.classList.add("hidden");
    loadData();
    renderAll();
    showToast(`Xin chào trở lại, ${found.name}!`, "success");
  }
}

function handleLogout() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  state.currentUser = null;
  state.currentFilter = "all";
  loadData();
  renderAll();
  showToast("Đã đăng xuất thành công", "info");
}

// ================= SIDEBAR & KÉO THẢ NHÃN =================
function renderSidebar() {
  const activeNotes = state.notes.filter((n) => !n.isDeleted && !n.isArchived);
  const pinnedNotes = activeNotes.filter((n) => n.isPinned);
  const archiveNotes = state.notes.filter((n) => !n.isDeleted && n.isArchived);
  const trashNotes = state.notes.filter((n) => n.isDeleted);

  const setCount = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setCount("countAll", activeNotes.length);
  setCount("countFavorites", pinnedNotes.length);
  setCount("countArchive", archiveNotes.length);
  setCount("countTrash", trashNotes.length);

  document.querySelectorAll(".sidebar-nav > .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.currentFilter);
  });

  const categoryListEl = document.getElementById("categoryList");
  if (!categoryListEl) return;
  categoryListEl.innerHTML = "";

  state.categories.forEach((cat) => {
    const count = activeNotes.filter((n) => n.labelIds.includes(cat.id)).length;
    const isActive = state.currentFilter === cat.id;

    const wrapper = document.createElement("div");
    wrapper.className = "category-item-wrapper draggable-label-pill";
    wrapper.draggable = true;
    wrapper.dataset.labelId = cat.id;

    wrapper.innerHTML = `
      <button class="nav-item ${isActive ? "active" : ""}" data-filter="${cat.id}">
        <i class="ph ph-tag"></i>
        <span>${escapeHtml(cat.name)}</span>
        <span class="badge">${count}</span>
      </button>
      <div class="cat-actions">
        <button type="button" class="icon-btn-sm edit-cat-btn" data-id="${cat.id}" title="Đổi tên nhãn">
          <i class="ph ph-pencil-simple"></i>
        </button>
        <button type="button" class="icon-btn-sm delete-cat-btn" data-id="${cat.id}" title="Xóa nhãn">
          <i class="ph ph-trash"></i>
        </button>
      </div>
    `;

    wrapper.addEventListener("dragstart", (e) => {
      state.draggedLabelId = cat.id;
      state.draggedNoteId = null;
      e.dataTransfer.effectAllowed = "copy";
    });

    wrapper.addEventListener("dragend", () => {
      state.draggedLabelId = null;
    });

    wrapper.addEventListener("dragover", (e) => {
      if (state.draggedNoteId) {
        e.preventDefault();
        wrapper.classList.add("drop-target");
      }
    });

    wrapper.addEventListener("dragleave", () => {
      wrapper.classList.remove("drop-target");
    });

    wrapper.addEventListener("drop", (e) => {
      e.preventDefault();
      wrapper.classList.remove("drop-target");
      if (state.draggedNoteId) {
        attachLabelToNote(state.draggedNoteId, cat.id);
        state.draggedNoteId = null;
      }
    });

    categoryListEl.appendChild(wrapper);
  });
}

function attachLabelToNote(noteId, labelId) {
  const note = state.notes.find((n) => n.id === noteId);
  const label = state.categories.find((c) => c.id === labelId);
  if (!note || !label) return;

  if (!note.labelIds.includes(labelId)) {
    note.labelIds.push(labelId);
    note.updatedAt = new Date().toISOString();
    saveData();
    renderAll();
    showToast(`Đã gắn nhãn "${label.name}"!`, "success");
  } else {
    showToast(`Ghi chú đã có nhãn "${label.name}" rồi`, "info");
  }
}

function removeLabelFromNote(noteId, labelId) {
  const note = state.notes.find((n) => n.id === noteId);
  if (!note) return;
  note.labelIds = note.labelIds.filter((id) => id !== labelId);
  note.updatedAt = new Date().toISOString();
  saveData();
  renderAll();
}

// ================= RENDER DANH SÁCH THẺ GHI CHÚ =================
function getFilteredAndSortedNotes() {
  let list = [];

  if (state.currentFilter === "trash") {
    list = state.notes.filter((n) => n.isDeleted);
  } else if (state.currentFilter === "archive") {
    list = state.notes.filter((n) => !n.isDeleted && n.isArchived);
  } else {
    list = state.notes.filter((n) => !n.isDeleted && !n.isArchived);
    if (state.currentFilter === "favorites") {
      list = list.filter((n) => n.isPinned);
    } else if (state.currentFilter !== "all") {
      list = list.filter((n) => n.labelIds.includes(state.currentFilter));
    }
  }

  const query = state.searchQuery.trim().toLowerCase();
  if (query) {
    list = list.filter((n) => {
      const inTitle = n.title.toLowerCase().includes(query);
      const inContent = n.content.toLowerCase().includes(query);
      const inChecklist = n.checklist.some((c) =>
        c.text.toLowerCase().includes(query),
      );
      return inTitle || inContent || inChecklist;
    });
  }

  list.sort((a, b) => {
    switch (state.sortBy) {
      case "custom":
        return (a.order ?? 0) - (b.order ?? 0);
      case "updatedDesc":
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      case "createdDesc":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "titleAsc":
        return a.title.localeCompare(b.title, "vi");
      default:
        return 0;
    }
  });

  return list;
}

function renderNotes() {
  const notesContainer = document.getElementById("notesContainer");
  const emptyState = document.getElementById("emptyState");
  const emptyTrashBtn = document.getElementById("emptyTrashBtn");
  const quickWrapper = document.getElementById("quickNoteWrapper");
  if (!notesContainer) return;

  const notes = getFilteredAndSortedNotes();
  updateHeaderTitle(notes.length);

  if (quickWrapper) {
    quickWrapper.classList.toggle(
      "hidden",
      ["trash", "archive"].includes(state.currentFilter),
    );
  }

  emptyTrashBtn?.classList.toggle(
    "hidden",
    !(state.currentFilter === "trash" && notes.length > 0),
  );

  if (notes.length === 0) {
    notesContainer.innerHTML = "";
    notesContainer.classList.add("hidden");
    renderEmptyState();
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");
  notesContainer.classList.remove("hidden");
  notesContainer.innerHTML = "";

  const canSplitPin = !["trash", "archive", "favorites"].includes(
    state.currentFilter,
  );
  const pinnedList = canSplitPin ? notes.filter((n) => n.isPinned) : [];
  const otherList = canSplitPin ? notes.filter((n) => !n.isPinned) : notes;

  if (pinnedList.length > 0) {
    const pinHeader = document.createElement("div");
    pinHeader.className = "notes-section-label";
    pinHeader.style.gridColumn = "1 / -1";
    pinHeader.textContent = "ĐÃ GHIM";
    notesContainer.appendChild(pinHeader);

    pinnedList.forEach((note) =>
      notesContainer.appendChild(createNoteCardElement(note)),
    );

    if (otherList.length > 0) {
      const otherHeader = document.createElement("div");
      otherHeader.className = "notes-section-label";
      otherHeader.style.gridColumn = "1 / -1";
      otherHeader.textContent = "KHÁC";
      notesContainer.appendChild(otherHeader);
    }
  }

  otherList.forEach((note) =>
    notesContainer.appendChild(createNoteCardElement(note)),
  );
}

function createNoteCardElement(note) {
  const card = document.createElement("article");
  card.className = "note-card";
  card.dataset.color = note.color || "default";
  card.dataset.id = note.id;
  card.draggable = true;

  const isTrash = state.currentFilter === "trash";
  const isArchive = note.isArchived;

  const labelsHtml = note.labelIds
    .map((lid) => {
      const cat = state.categories.find((c) => c.id === lid);
      if (!cat) return "";
      return `
        <span class="label-chip">
          ${escapeHtml(cat.name)}
          ${!isTrash ? `<button type="button" data-action="remove-label" data-label-id="${lid}" title="Gỡ nhãn">×</button>` : ""}
        </span>
      `;
    })
    .join("");

  let bodyContentHtml = "";
  if (note.isChecklist && note.checklist.length > 0) {
    bodyContentHtml = `
      <div class="checklist-preview">
        ${note.checklist
          .map(
            (item) => `
          <label class="checklist-item-row ${item.done ? "checked" : ""}">
            <input type="checkbox" data-action="toggle-check" data-check-id="${item.id}" ${item.done ? "checked" : ""} />
            <span>${escapeHtml(item.text)}</span>
          </label>
        `,
          )
          .join("")}
      </div>
    `;
  } else {
    bodyContentHtml = `<p class="note-preview">${escapeHtml(note.content || "Không có nội dung...")}</p>`;
  }

  const isMenuOpen = state.openMenuNoteId === note.id;
  const isPickerOpen = state.showLabelPickerForNoteId === note.id;

  // ĐÃ BỎ onclick="event.stopPropagation()" ĐỂ CÁC NÚT BÊN TRONG HOẠT ĐỘNG BÌNH THƯỜNG
  const moreMenuHtml = isMenuOpen
    ? `
    <div class="keep-more-menu" data-menu-box="true">
      <button type="button" data-action="toggle-label-picker"><i class="ph ph-tag"></i> Thêm nhãn</button>
      <button type="button" data-action="duplicate"><i class="ph ph-copy"></i> Tạo bản sao</button>
      <button type="button" data-action="toggle-checklist"><i class="ph ph-check-square"></i> ${note.isChecklist ? "Ẩn hộp kiểm" : "Hiển thị hộp kiểm"}</button>
      <button type="button" data-action="delete" style="color:var(--danger);"><i class="ph ph-trash"></i> Xóa ghi chú</button>
      <div class="label-picker-popover ${isPickerOpen ? "" : "hidden"}">
        <div style="font-size:0.75rem;font-weight:700;margin-bottom:4px;color:var(--text-muted);">Gắn nhãn ghi chú</div>
        ${state.categories
          .map(
            (c) => `
          <label class="label-picker-item">
            <input type="checkbox" data-action="toggle-note-label" data-label-id="${c.id}" ${note.labelIds.includes(c.id) ? "checked" : ""} />
            <span>${escapeHtml(c.name)}</span>
          </label>
        `,
          )
          .join("")}
      </div>
    </div>
  `
    : "";

  card.innerHTML = `
    <div class="note-card-body">
      <div class="note-card-top" style="display:flex;justify-content:space-between;align-items:flex-start;">
        <h3 class="note-title" style="margin:0;">${escapeHtml(note.title || "Ghi chú không tiêu đề")}</h3>
        ${
          !isTrash
            ? `
          <button type="button" class="fav-btn ${note.isPinned ? "active" : ""}" data-action="pin" title="${note.isPinned ? "Bỏ ghim" : "Ghim ghi chú"}">
            <i class="${note.isPinned ? "ph-fill" : "ph"} ph-push-pin"></i>
          </button>
        `
            : ""
        }
      </div>
      ${bodyContentHtml}
      ${labelsHtml ? `<div class="note-labels-list">${labelsHtml}</div>` : ""}
    </div>

    <div class="note-card-footer">
      <span class="note-date">${formatDate(note.updatedAt)}</span>
      <div class="note-actions">
        ${
          !isTrash
            ? `
          <button type="button" class="card-action-btn" data-action="cycle-color" title="Tùy chọn nền">
            <i class="ph ph-palette"></i>
          </button>
          <button type="button" class="card-action-btn" data-action="archive" title="${isArchive ? "Hủy lưu trữ" : "Lưu trữ"}">
            <i class="ph ${isArchive ? "ph-arrow-u-up-left" : "ph-archive-box"}"></i>
          </button>
          <button type="button" class="card-action-btn" data-action="more-menu" title="Thêm">
            <i class="ph-bold ph-dots-three-vertical"></i>
          </button>
        `
            : `
          <button type="button" class="card-action-btn restore" data-action="restore" title="Khôi phục">
            <i class="ph ph-arrow-u-up-left"></i>
          </button>
          <button type="button" class="card-action-btn delete" data-action="permanent-delete" title="Xóa vĩnh viễn">
            <i class="ph ph-trash"></i>
          </button>
        `
        }
      </div>
    </div>
    ${moreMenuHtml}
  `;

  // Kéo thả thẻ ghi chú & nhận nhãn
  card.addEventListener("dragstart", (e) => {
    state.draggedNoteId = note.id;
    state.draggedLabelId = null;
    card.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
  });

  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    document
      .querySelectorAll(".note-card")
      .forEach((c) => c.classList.remove("drag-over"));
    state.draggedNoteId = null;
  });

  card.addEventListener("dragover", (e) => {
    e.preventDefault();
    if (state.draggedNoteId && state.draggedNoteId !== note.id) {
      card.classList.add("drag-over");
    } else if (state.draggedLabelId) {
      card.style.outline = "2px dashed var(--primary)";
    }
  });

  card.addEventListener("dragleave", () => {
    card.classList.remove("drag-over");
    card.style.outline = "";
  });

  card.addEventListener("drop", (e) => {
    e.preventDefault();
    card.classList.remove("drag-over");
    card.style.outline = "";

    if (state.draggedLabelId) {
      attachLabelToNote(note.id, state.draggedLabelId);
      state.draggedLabelId = null;
      return;
    }

    if (state.draggedNoteId && state.draggedNoteId !== note.id) {
      reorderNotes(state.draggedNoteId, note.id);
      state.draggedNoteId = null;
    }
  });

  return card;
}

function reorderNotes(sourceId, targetId) {
  const sourceIndex = state.notes.findIndex((n) => n.id === sourceId);
  const targetIndex = state.notes.findIndex((n) => n.id === targetId);
  if (sourceIndex === -1 || targetIndex === -1) return;

  // Lấy trạng thái ghim của thẻ đích TRƯỚC khi thay đổi vị trí mảng
  const targetPinnedState = state.notes[targetIndex].isPinned;

  const [movedNote] = state.notes.splice(sourceIndex, 1);
  movedNote.isPinned = targetPinnedState;
  state.notes.splice(targetIndex, 0, movedNote);

  normalizeOrders();
  state.sortBy = "custom";
  const sortEl = document.getElementById("sortSelect");
  if (sortEl) sortEl.value = "custom";
  savePrefs();
  saveData();
  renderNotes();
}

function normalizeOrders() {
  state.notes.forEach((n, i) => {
    n.order = i;
  });
}
// ================= XỬ LÝ HÀNH ĐỘNG TRÊN THẺ GHI CHÚ =================
function handleCardAction(noteId, action, targetEl) {
  const note = state.notes.find((n) => n.id === noteId);
  if (!note) return;

  switch (action) {
    case "pin":
      note.isPinned = !note.isPinned;
      if (note.isPinned) {
        state.notes = [note, ...state.notes.filter((n) => n.id !== noteId)];
        normalizeOrders();
      }
      showToast(
        note.isPinned ? "Đã ghim ghi chú lên đầu" : "Đã bỏ ghim",
        "info",
      );
      break;

    case "cycle-color": {
      const nextIdx =
        (NOTE_COLORS.indexOf(note.color) + 1) % NOTE_COLORS.length;
      note.color = NOTE_COLORS[nextIdx];
      break;
    }

    case "archive":
      note.isArchived = !note.isArchived;
      if (note.isArchived) note.isPinned = false;
      showToast(
        note.isArchived ? "Đã lưu trữ ghi chú" : "Đã hủy lưu trữ",
        "info",
      );
      break;

    case "delete":
      note.isDeleted = true;
      note.isPinned = false;
      state.openMenuNoteId = null;
      state.showLabelPickerForNoteId = null;
      showToast("Đã chuyển ghi chú vào thùng rác", "info");
      break;

    case "restore":
      note.isDeleted = false;
      showToast("Đã khôi phục ghi chú", "success");
      break;

    case "permanent-delete":
      state.notes = state.notes.filter((n) => n.id !== noteId);
      showToast("Đã xóa vĩnh viễn ghi chú", "warning");
      break;

    case "duplicate": {
      const copy = {
        ...JSON.parse(JSON.stringify(note)),
        id: "note_" + Date.now(),
        title: note.title ? `${note.title} (Bản sao)` : "Bản sao ghi chú",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.notes.unshift(copy);
      normalizeOrders();
      state.openMenuNoteId = null;
      state.showLabelPickerForNoteId = null;
      showToast("Đã tạo bản sao ghi chú", "success");
      break;
    }

    case "toggle-checklist":
      note.isChecklist = !note.isChecklist;
      if (note.isChecklist && note.checklist.length === 0 && note.content) {
        note.checklist = note.content
          .split("\n")
          .filter((l) => l.trim())
          .map((text, idx) => ({
            id: "chk_" + Date.now() + idx,
            text: text.replace(/^[-*\d.]+\s*/, ""),
            done: false,
          }));
      } else if (!note.isChecklist && note.checklist.length > 0) {
        note.content = note.checklist.map((c) => `- ${c.text}`).join("\n");
      }
      state.openMenuNoteId = null;
      state.showLabelPickerForNoteId = null;
      break;

    case "toggle-check": {
      const chkId = targetEl.dataset.checkId;
      const item = note.checklist.find((c) => c.id === chkId);
      if (item) item.done = targetEl.checked;
      break;
    }

    case "remove-label":
      removeLabelFromNote(noteId, targetEl.dataset.labelId);
      return;

    case "more-menu":
      if (state.openMenuNoteId === noteId) {
        state.openMenuNoteId = null;
        state.showLabelPickerForNoteId = null;
      } else {
        state.openMenuNoteId = noteId;
        state.showLabelPickerForNoteId = null;
      }
      renderNotes();
      return;

    case "toggle-label-picker":
      state.showLabelPickerForNoteId =
        state.showLabelPickerForNoteId === noteId ? null : noteId;
      renderNotes();
      return;

    case "toggle-note-label": {
      const lid = targetEl.dataset.labelId;
      if (targetEl.checked) {
        if (!note.labelIds.includes(lid)) note.labelIds.push(lid);
      } else {
        note.labelIds = note.labelIds.filter((id) => id !== lid);
      }
      note.updatedAt = new Date().toISOString();
      saveData();
      renderAll();
      return;
    }
  }

  note.updatedAt = new Date().toISOString();
  saveData();
  renderAll();
}

// ================= TRÌNH SOẠN THẢO (EDITOR MODAL) =================
function openEditor(noteId = null) {
  const modal = document.getElementById("editorModal");
  if (!modal) return;
  const titleInput = document.getElementById("noteTitleInput");
  const contentInput = document.getElementById("noteContentInput");
  const catSelect = document.getElementById("noteCategorySelect");
  const dateInfo = document.getElementById("editorDateInfo");

  document.getElementById("aiResultBox")?.classList.add("hidden");

  if (catSelect) {
    catSelect.innerHTML =
      `<option value="">-- Không nhãn --</option>` +
      state.categories
        .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
        .join("");
  }

  if (noteId) {
    const note = state.notes.find((n) => n.id === noteId);
    if (!note) return;
    state.editingNoteId = note.id;
    state.editorColor = note.color || "default";
    state.editorPinned = note.isPinned;

    if (titleInput) titleInput.value = note.title;
    if (contentInput) {
      contentInput.value = note.isChecklist
        ? note.checklist.map((c) => c.text).join("\n")
        : note.content;
    }
    if (catSelect) catSelect.value = note.labelIds[0] || "";
    if (dateInfo)
      dateInfo.textContent = `Cập nhật: ${formatDate(note.updatedAt, true)}`;
  } else {
    state.editingNoteId = null;
    state.editorColor = "default";
    state.editorPinned = state.currentFilter === "favorites";

    if (titleInput) titleInput.value = "";
    if (contentInput) contentInput.value = "";
    if (
      catSelect &&
      !["all", "favorites", "archive", "trash"].includes(state.currentFilter)
    ) {
      catSelect.value = state.currentFilter;
    }
    if (dateInfo) dateInfo.textContent = "Ghi chú mới";
  }

  updateEditorVisuals();
  modal.classList.remove("hidden");
  setTimeout(() => titleInput?.focus(), 50);
}

function updateEditorVisuals() {
  const dialog = document.getElementById("editorDialog");
  if (dialog) dialog.dataset.color = state.editorColor;

  document.querySelectorAll("#editorColorPicker .color-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.color === state.editorColor);
  });

  const favBtn = document.getElementById("editorFavoriteBtn");
  if (favBtn) {
    favBtn.innerHTML = `<i class="${state.editorPinned ? "ph-fill" : "ph"} ph-push-pin" style="color: ${state.editorPinned ? "var(--primary)" : "inherit"}"></i>`;
  }
}

function saveCurrentNote() {
  const title = document.getElementById("noteTitleInput")?.value.trim() || "";
  const content =
    document.getElementById("noteContentInput")?.value.trim() || "";
  const categoryId = document.getElementById("noteCategorySelect")?.value || "";

  if (!title && !content) return false;
  const now = new Date().toISOString();

  if (state.editingNoteId) {
    const note = state.notes.find((n) => n.id === state.editingNoteId);
    if (note) {
      note.title = title;
      note.content = content;
      if (note.isChecklist) {
        note.checklist = content
          .split("\n")
          .filter(Boolean)
          .map((t, i) => ({
            id: note.checklist[i]?.id || "chk_" + Date.now() + i,
            text: t,
            done: note.checklist[i]?.done || false,
          }));
      }
      if (categoryId && !note.labelIds.includes(categoryId)) {
        note.labelIds = [categoryId, ...note.labelIds];
      }
      note.color = state.editorColor;
      note.isPinned = state.editorPinned;
      note.updatedAt = now;
    }
  } else {
    state.notes.unshift({
      id: "note_" + Date.now(),
      title,
      content,
      isChecklist: false,
      checklist: [],
      labelIds: categoryId ? [categoryId] : [],
      color: state.editorColor,
      isPinned: state.editorPinned,
      isArchived: false,
      isDeleted: false,
      order: -1,
      createdAt: now,
      updatedAt: now,
    });
    normalizeOrders();
  }

  saveData();
  renderAll();
  return true;
}

// ================= GẮN TOÀN BỘ SỰ KIỆN GIAO DIỆN =================
function bindAllEvents() {
  // 1. Đóng menu 3 chấm khi click ra ngoài thẻ
  document.addEventListener("click", (e) => {
    if (state.openMenuNoteId && !e.target.closest(".note-card")) {
      state.openMenuNoteId = null;
      state.showLabelPickerForNoteId = null;
      renderNotes();
    }
  });

  // 2. Mọi thao tác trên thẻ ghi chú
  document.getElementById("notesContainer")?.addEventListener("click", (e) => {
    const card = e.target.closest(".note-card");
    if (!card) return;
    const noteId = card.dataset.id;

    // Nếu bấm vào nút hoặc checkbox có data-action
    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      e.stopPropagation();
      handleCardAction(noteId, actionEl.dataset.action, actionEl);
      return;
    }

    // Nếu bấm vào vùng trống bên trong hộp menu 3 chấm -> không mở modal sửa
    if (e.target.closest("[data-menu-box]")) {
      e.stopPropagation();
      return;
    }

    // Click vào thân thẻ -> mở modal chỉnh sửa chi tiết
    if (state.currentFilter !== "trash") {
      openEditor(noteId);
    }
  });

  // 3. Lọc trên Sidebar & Sửa/Xóa nhãn
  document.querySelector(".sidebar-nav")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-cat-btn");
    if (editBtn) {
      e.stopPropagation();
      const cat = state.categories.find((c) => c.id === editBtn.dataset.id);
      const newName = cat ? prompt("Đổi tên nhãn:", cat.name) : null;
      if (newName && newName.trim()) {
        cat.name = newName.trim();
        saveData();
        renderAll();
      }
      return;
    }

    const delBtn = e.target.closest(".delete-cat-btn");
    if (delBtn) {
      e.stopPropagation();
      const id = delBtn.dataset.id;
      if (confirm("Xóa nhãn này? Các ghi chú vẫn được giữ lại.")) {
        state.categories = state.categories.filter((c) => c.id !== id);
        state.notes.forEach((n) => {
          n.labelIds = n.labelIds.filter((lid) => lid !== id);
        });
        if (state.currentFilter === id) state.currentFilter = "all";
        saveData();
        renderAll();
      }
      return;
    }

    const navBtn = e.target.closest(".nav-item");
    if (navBtn && navBtn.dataset.filter) {
      state.currentFilter = navBtn.dataset.filter;
      state.openMenuNoteId = null;
      renderAll();
    }
  });

  // 4. Nút thêm nhãn mới
  document.getElementById("addCategoryBtn")?.addEventListener("click", () => {
    const name = prompt("Nhập tên nhãn mới:");
    if (name && name.trim()) {
      state.categories.push({ id: "cat_" + Date.now(), name: name.trim() });
      saveData();
      renderAll();
    }
  });

  // 5. Nút Tạo ghi chú mới (Header) & Các nút trong Editor Modal
  document
    .getElementById("newNoteBtn")
    ?.addEventListener("click", () => openEditor());
  document.getElementById("closeEditorBtn")?.addEventListener("click", () => {
    saveCurrentNote();
    document.getElementById("editorModal")?.classList.add("hidden");
  });
  document.getElementById("saveNoteBtn")?.addEventListener("click", () => {
    if (saveCurrentNote()) {
      document.getElementById("editorModal")?.classList.add("hidden");
      showToast("Đã lưu ghi chú!", "success");
    }
  });
  document
    .getElementById("editorFavoriteBtn")
    ?.addEventListener("click", () => {
      state.editorPinned = !state.editorPinned;
      updateEditorVisuals();
    });
  document
    .getElementById("editorColorPicker")
    ?.addEventListener("click", (e) => {
      const dot = e.target.closest(".color-dot");
      if (dot) {
        state.editorColor = dot.dataset.color;
        updateEditorVisuals();
      }
    });

  // 6. Dọn sạch thùng rác
  document.getElementById("emptyTrashBtn")?.addEventListener("click", () => {
    if (confirm("Xóa vĩnh viễn tất cả ghi chú trong thùng rác?")) {
      state.notes = state.notes.filter((n) => !n.isDeleted);
      saveData();
      renderAll();
    }
  });

  // 7. Tìm kiếm, Sắp xếp, Đổi Theme, Đổi Grid/List
  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    document
      .getElementById("clearSearchBtn")
      ?.classList.toggle("hidden", !state.searchQuery);
    renderNotes();
  });

  document.getElementById("clearSearchBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("searchInput");
    if (inp) inp.value = "";
    state.searchQuery = "";
    document.getElementById("clearSearchBtn")?.classList.add("hidden");
    renderNotes();
  });

  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    savePrefs();
    renderNotes();
  });

  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
    savePrefs();
  });

  document.getElementById("viewToggleBtn")?.addEventListener("click", () => {
    state.viewMode = state.viewMode === "grid" ? "list" : "grid";
    applyViewMode(state.viewMode);
    savePrefs();
  });

  // 8. Auth Modal
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => openAuthModal(tab.dataset.tab));
  });
  document
    .getElementById("closeAuthModalBtn")
    ?.addEventListener("click", () => {
      document.getElementById("authModal")?.classList.add("hidden");
    });
  document
    .getElementById("authForm")
    ?.addEventListener("submit", handleAuthSubmit);
}

// ================= TIỆN ÍCH =================
function updateHeaderTitle(count) {
  const titleEl = document.getElementById("currentViewTitle");
  const countEl = document.getElementById("filteredCountText");
  if (!titleEl || !countEl) return;

  const map = {
    all: "Ghi chú",
    favorites: "Ghi chú đã ghim",
    archive: "Lưu trữ",
    trash: "Thùng rác",
  };

  if (map[state.currentFilter]) {
    titleEl.textContent = map[state.currentFilter];
  } else {
    const cat = state.categories.find((c) => c.id === state.currentFilter);
    titleEl.textContent = cat ? cat.name : "Nhãn";
  }
  countEl.textContent = `${count} ghi chú`;
}

function renderAll() {
  renderUserAuthArea();
  renderSidebar();
  renderNotes();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso, full = false) {
  const d = new Date(iso);
  return full
    ? d.toLocaleString("vi-VN")
    : d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function applyViewMode(mode) {
  const container = document.getElementById("notesContainer");
  if (container) container.classList.toggle("list-view", mode === "list");
}

function showToast(msg, type = "info") {
  const toastEl = document.getElementById("toast");
  if (toastEl) {
    toastEl.textContent = msg;
    toastEl.className = `toast show ${type}`;
    setTimeout(() => toastEl.classList.remove("show"), 2500);
  } else {
    console.log(`[${type}] ${msg}`);
  }
}
// ================= KHÔI PHỤC TRỢ LÝ TRÍ TUỆ NHÂN TẠO (AI ASSISTANT) =================
// ================= FIX TRIỆT ĐỂ TRỢ LÝ AI (BẮT TRỰC TIẾP THEO CHỮ TRÊN NÚT) =================
function runAIAssistant(action) {
  const titleInput = document.getElementById("noteTitleInput");
  const contentInput = document.getElementById("noteContentInput");
  const resultBox = document.getElementById("aiResultBox");
  const outputText = document.getElementById("aiOutputText");

  if (!titleInput || !contentInput || !resultBox || !outputText) {
    alert(
      "Không tìm thấy các thẻ #noteTitleInput, #noteContentInput, #aiResultBox hoặc #aiOutputText trong HTML!",
    );
    return;
  }

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title && !content) {
    showToast(
      "Hãy nhập một ít tiêu đề hoặc nội dung để AI phân tích!",
      "warning",
    );
    return;
  }

  resultBox.classList.remove("hidden");
  outputText.innerHTML = `<span style="color:var(--primary);font-weight:500;">⏳ AI đang phân tích nội dung...</span>`;

  setTimeout(() => {
    let generated = "";

    if (action === "summarize") {
      const lines = content
        .split(/[\n.!?]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 5);
      if (lines.length === 0) {
        generated = `📌 Tóm tắt: ${title || content}`;
      } else {
        const topPoints = lines
          .slice(0, 3)
          .map((l) => `• ${l}`)
          .join("\n");
        generated = `📌 TÓM TẮT Ý CHÍNH:\n${topPoints}`;
      }
      state.aiPendingAction = "append";
    } else if (action === "expand") {
      const topic = title || content.slice(0, 50);
      generated =
        `${content ? content + "\n\n" : ""}--- Gợi ý triển khai chi tiết từ AI ---\n` +
        `1. Mục tiêu cốt lõi của "${topic}": Xác định rõ kết quả đầu ra và thời hạn hoàn thành.\n` +
        `2. Các bước thực hiện ưu tiên:\n   - Bước 1: Chuẩn bị tài nguyên và phân tích yêu cầu.\n   - Bước 2: Triển khai từng hạng mục theo mức độ quan trọng.\n   - Bước 3: Kiểm tra, đánh giá và tối ưu hóa kết quả.\n` +
        `3. Lưu ý quan trọng: Theo dõi tiến độ hằng ngày để tránh dồn việc.`;
      state.aiPendingAction = "replace";
    } else if (action === "fix") {
      const fixed = content
        .split("\n")
        .map((line) => {
          let clean = line.trim().replace(/\s+/g, " ");
          if (!clean) return "";
          clean = clean.charAt(0).toUpperCase() + clean.slice(1);
          if (!/[.!?:;]$/.test(clean)) clean += ".";
          return clean;
        })
        .join("\n");
      generated = fixed || title;
      state.aiPendingAction = "replace";
    } else if (action === "auto-tag") {
      const text = `${title} ${content}`.toLowerCase();
      let matchedCat = state.categories[0];

      const rules = [
        {
          keywords: [
            "học",
            "js",
            "code",
            "thuật toán",
            "sách",
            "ôn tập",
            "bài",
            "lập trình",
            "react",
            "python",
          ],
          match: "học",
        },
        {
          keywords: [
            "dự án",
            "họp",
            "deadline",
            "khách hàng",
            "báo cáo",
            "công việc",
            "kpi",
            "team",
          ],
          match: "công việc",
        },
        {
          keywords: [
            "ý tưởng",
            "startup",
            "tính năng",
            "sáng tạo",
            "app",
            "giải pháp",
            "nội dung",
          ],
          match: "ý tưởng",
        },
        {
          keywords: [
            "du lịch",
            "ăn",
            "tập",
            "sức khỏe",
            "mua sắm",
            "gia đình",
            "cá nhân",
            "chi tiêu",
          ],
          match: "cá nhân",
        },
      ];

      for (const rule of rules) {
        if (rule.keywords.some((kw) => text.includes(kw))) {
          const foundCat = state.categories.find((c) =>
            c.name.toLowerCase().includes(rule.match),
          );
          if (foundCat) {
            matchedCat = foundCat;
            break;
          }
        }
      }

      state.aiPendingAction = "category";
      state.aiPendingResult = matchedCat?.id || "";
      outputText.innerHTML = `✨ AI đề xuất gắn nhãn: <strong>${escapeHtml(matchedCat?.name || "Mặc định")}</strong>`;
      return;
    }

    state.aiPendingResult = generated;
    outputText.innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;font-size:0.88rem;margin:0;">${escapeHtml(generated)}</pre>`;
  }, 350);
}

function applyAIResult() {
  const contentInput = document.getElementById("noteContentInput");
  const catSelect = document.getElementById("noteCategorySelect");
  const resultBox = document.getElementById("aiResultBox");

  if (state.aiPendingAction === "category" && state.aiPendingResult) {
    if (catSelect) catSelect.value = state.aiPendingResult;
    if (state.editingNoteId) {
      attachLabelToNote(state.editingNoteId, state.aiPendingResult);
    }
    showToast("Đã áp dụng nhãn AI gợi ý!", "success");
  } else if (state.aiPendingAction === "append" && contentInput) {
    contentInput.value =
      `${state.aiPendingResult}\n\n${contentInput.value}`.trim();
    showToast("Đã chèn tóm tắt AI vào đầu ghi chú!", "success");
  } else if (state.aiPendingAction === "replace" && contentInput) {
    contentInput.value = state.aiPendingResult;
    showToast("Đã áp dụng nội dung từ AI!", "success");
  }

  resultBox?.classList.add("hidden");
  saveCurrentNote();
}

// Lắng nghe toàn trang (Document-level Delegation) để không bao giờ trượt sự kiện
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const text = btn.textContent.trim().toLowerCase();

  if (text === "tóm tắt ý chính") {
    e.preventDefault();
    runAIAssistant("summarize");
  } else if (text === "viết tiếp nội dung") {
    e.preventDefault();
    runAIAssistant("expand");
  } else if (text === "sửa lỗi chính tả") {
    e.preventDefault();
    runAIAssistant("fix");
  } else if (text === "gợi ý danh mục") {
    e.preventDefault();
    runAIAssistant("auto-tag");
  } else if (btn.id === "applyAiBtn" || text.includes("áp dụng")) {
    e.preventDefault();
    applyAIResult();
  } else if (
    btn.id === "discardAiBtn" ||
    btn.id === "closeAiBoxBtn" ||
    text === "hủy bỏ" ||
    text === "đóng gợi ý"
  ) {
    const resultBox = document.getElementById("aiResultBox");
    if (resultBox && !resultBox.classList.contains("hidden")) {
      e.preventDefault();
      resultBox.classList.add("hidden");
    }
  }
});

// ================= HỆ THỐNG MULTI-THEME & HỌA TIẾT NỀN =================
const APP_THEMES = [
  { id: "light", name: "Sáng", bg: "#f8fafc" },
  { id: "sepia", name: "Giấy ấm", bg: "#f4ecd8" },
  { id: "dark", name: "Tối", bg: "#121212" },
];

const APP_PATTERNS = [
  { id: "none", name: "Nền trơn" },
  { id: "dots", name: "Chấm bi" },
  { id: "grid", name: "Lưới ô" },
  { id: "diagonal", name: "Sọc chéo" },
];

function initThemeStudio() {
  const themeBtn = document.getElementById("themeToggleBtn");
  if (!themeBtn || document.getElementById("themeStudioPopover")) return;

  // Khôi phục theme và họa tiết đã lưu
  const savedPrefs = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.PREFS) || "{}",
  );
  state.theme = savedPrefs.theme || "light";
  state.pattern = savedPrefs.pattern || "none";
  applyThemeAndPattern(state.theme, state.pattern);

  // Bọc nút themeToggleBtn để gắn menu chọn
  const wrapper = document.createElement("div");
  wrapper.className = "theme-studio-wrapper";
  themeBtn.parentNode.insertBefore(wrapper, themeBtn);
  wrapper.appendChild(themeBtn);

  const popover = document.createElement("div");
  popover.id = "themeStudioPopover";
  popover.className = "theme-studio-popover hidden";
  popover.innerHTML = `
    <div class="theme-studio-title">Bảng màu giao diện</div>
    <div class="theme-swatches">
      ${APP_THEMES.map(
        (t) => `
        <button type="button"
          class="theme-swatch-btn ${state.theme === t.id ? "active" : ""}"
          data-theme-choice="${t.id}"
          title="${t.name}"
          style="background:${t.bg};">
        </button>
      `,
      ).join("")}
    </div>
    <div class="theme-studio-title">Họa tiết nền (Keep)</div>
    <div class="pattern-options">
      ${APP_PATTERNS.map(
        (p) => `
        <button type="button"
          class="pattern-btn ${state.pattern === p.id ? "active" : ""}"
          data-pattern-choice="${p.id}">
          ${p.name}
        </button>
      `,
      ).join("")}
    </div>
  `;
  wrapper.appendChild(popover);

  // Thay sự kiện toggle sáng/tối cũ bằng mở bảng chọn Theme Studio
  const freshBtn = themeBtn.cloneNode(true);
  themeBtn.parentNode.replaceChild(freshBtn, themeBtn);

  freshBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    popover.classList.toggle("hidden");
  });

  popover.addEventListener("click", (e) => {
    e.stopPropagation();
    const themeChoice = e.target.closest("[data-theme-choice]");
    if (themeChoice) {
      state.theme = themeChoice.dataset.themeChoice;
      applyThemeAndPattern(state.theme, state.pattern);
      updateThemeStudioUI();
      saveThemePrefs();
      return;
    }

    const patternChoice = e.target.closest("[data-pattern-choice]");
    if (patternChoice) {
      state.pattern = patternChoice.dataset.patternChoice;
      applyThemeAndPattern(state.theme, state.pattern);
      updateThemeStudioUI();
      saveThemePrefs();
    }
  });

  document.addEventListener("click", () => {
    popover.classList.add("hidden");
  });
}

function applyThemeAndPattern(theme, pattern) {
  document.documentElement.setAttribute("data-theme", theme || "light");
  document.body.setAttribute("data-pattern", pattern || "none");
}

function updateThemeStudioUI() {
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === state.theme);
  });
  document.querySelectorAll("[data-pattern-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.patternChoice === state.pattern);
  });
}

function saveThemePrefs() {
  const currentPrefs = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.PREFS) || "{}",
  );
  localStorage.setItem(
    STORAGE_KEYS.PREFS,
    JSON.stringify({
      ...currentPrefs,
      viewMode: state.viewMode,
      theme: state.theme,
      pattern: state.pattern,
      sortBy: state.sortBy,
    }),
  );
}

document.addEventListener("DOMContentLoaded", initThemeStudio);

// ================= FIX 3 NÚT TRÊN GIAO DIỆN (GRID/LIST, BÁNH RĂNG, MÀU QUICK NOTE) =================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Fix 6 chấm màu trong thanh Tạo ghi chú nhanh
  const quickWrapper = document.getElementById("quickNoteWrapper");
  if (quickWrapper) {
    quickWrapper.querySelectorAll(".quick-color-dot").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        quickWrapper
          .querySelectorAll(".quick-color-dot")
          .forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
        quickWrapper.dataset.color = dot.dataset.color;
      });
    });
  }

  // 2. Fix nút chuyển Lưới / Danh sách (bắt theo icon squares/list hoặc #viewToggleBtn)
  const viewBtn =
    document.getElementById("viewToggleBtn") ||
    document.querySelector(
      "header button:has(.ph-squares-four), header button:has(.ph-list)",
    );

  if (viewBtn) {
    const freshViewBtn = viewBtn.cloneNode(true);
    viewBtn.parentNode.replaceChild(freshViewBtn, viewBtn);

    const syncViewIcon = () => {
      const container = document.getElementById("notesContainer");
      const isList = state.viewMode === "list";
      if (container) {
        container.classList.toggle("list-view", isList);
        container.classList.toggle("list-layout", isList);
      }
      freshViewBtn.innerHTML = isList
        ? '<i class="ph ph-squares-four"></i>'
        : '<i class="ph ph-list-dashes"></i>';
      freshViewBtn.title = isList
        ? "Chuyển sang dạng Lưới"
        : "Chuyển sang dạng Danh sách";
    };

    syncViewIcon();
    freshViewBtn.addEventListener("click", () => {
      state.viewMode = state.viewMode === "grid" ? "list" : "grid";
      syncViewIcon();
      savePrefs();
    });
  }

  // 3. Fix nút Bánh răng (Cài đặt / Xuất - Nhập dữ liệu / Phím tắt)
  const gearBtn =
    document.getElementById("settingsBtn") ||
    document.querySelector("header button:has(.ph-gear)");

  if (gearBtn) {
    // Tạo modal cài đặt nếu chưa có trong HTML
    if (!document.getElementById("smartSettingsModal")) {
      const modalHtml = `
        <div id="smartSettingsModal" class="modal-overlay hidden" style="position:fixed;inset:0;background:rgba(0,0,0,0.45);display:grid;place-items:center;z-index:999;">
          <div style="background:var(--bg-surface,#fff);color:var(--text-main,#1e293b);width:92%;max-width:420px;border-radius:16px;padding:20px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <h3 style="margin:0;font-size:1.1rem;">⚙️ Cài đặt SmartNote</h3>
              <button type="button" id="closeSmartSettings" class="icon-btn-sm"><i class="ph-bold ph-x"></i></button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:0.9rem;">
              <div style="padding:10px;border-radius:10px;background:var(--bg-app,#f8fafc);border:1px solid var(--border-color,#e2e8f0);">
                <strong>Phím tắt nhanh:</strong>
                <div style="margin-top:4px;color:var(--text-muted,#64748b);font-size:0.83rem;">
                  • <code>Ctrl + K</code>: Tìm kiếm nhanh ghi chú<br>
                  • Kéo nhãn thả vào thẻ để gắn nhãn ngay
                </div>
              </div>
              <button type="button" id="exportBackupBtn" class="btn btn-secondary" style="justify-content:center;">
                <i class="ph ph-download-simple"></i> Sao lưu dữ liệu (Tải file JSON)
              </button>
              <button type="button" id="resetDemoDataBtn" class="btn btn-secondary" style="justify-content:center;color:var(--danger,#ef4444);">
                <i class="ph ph-arrow-counter-clockwise"></i> Khôi phục dữ liệu mẫu ban đầu
              </button>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML("beforeend", modalHtml);

      const settingsModal = document.getElementById("smartSettingsModal");
      document
        .getElementById("closeSmartSettings")
        .addEventListener("click", () => {
          settingsModal.classList.add("hidden");
        });
      settingsModal.addEventListener("click", (e) => {
        if (e.target === settingsModal) settingsModal.classList.add("hidden");
      });

      // Tải file JSON sao lưu
      document
        .getElementById("exportBackupBtn")
        .addEventListener("click", () => {
          const blob = new Blob(
            [
              JSON.stringify(
                { notes: state.notes, categories: state.categories },
                null,
                2,
              ),
            ],
            { type: "application/json" },
          );
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `SmartNote_Backup_${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
        });

      // Khôi phục dữ liệu mẫu
      document
        .getElementById("resetDemoDataBtn")
        .addEventListener("click", () => {
          if (confirm("Khôi phục lại toàn bộ ghi chú và nhãn mặc định?")) {
            state.notes = [...SEED_NOTES];
            state.categories = [...DEFAULT_CATEGORIES];
            saveData();
            renderAll();
            settingsModal.classList.add("hidden");
          }
        });
    }

    gearBtn.addEventListener("click", () => {
      document.getElementById("smartSettingsModal")?.classList.remove("hidden");
    });
  }

  // Hỗ trợ phím tắt Ctrl + K để focus thanh tìm kiếm
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("searchInput")?.focus();
    }
  });
});

function renderEmptyState() {
  const iconEl = document.getElementById("emptyIcon");
  const titleEl = document.getElementById("emptyTitle");
  const descEl = document.getElementById("emptyDesc");
  // Tìm nút tạo ghi chú bên trong emptyState (dù đặt id là emptyActionBtn hay nút bất kỳ)
  const emptyState = document.getElementById("emptyState");
  const btnEl =
    document.getElementById("emptyActionBtn") ||
    emptyState?.querySelector("button");

  if (!emptyState) return;

  if (state.searchQuery.trim() !== "") {
    if (iconEl) iconEl.innerHTML = '<i class="ph ph-magnifying-glass"></i>';
    if (titleEl) titleEl.textContent = "Không tìm thấy kết quả phù hợp";
    if (descEl)
      descEl.textContent = `Không có ghi chú nào khớp với "${state.searchQuery}".`;
    if (btnEl) {
      btnEl.innerHTML = '<i class="ph ph-x"></i> Xóa tìm kiếm';
      btnEl.classList.remove("hidden");
      btnEl.onclick = () => {
        const inp = document.getElementById("searchInput");
        if (inp) inp.value = "";
        state.searchQuery = "";
        document.getElementById("clearSearchBtn")?.classList.add("hidden");
        renderNotes();
      };
    }
  } else if (state.currentFilter === "trash") {
    if (iconEl) iconEl.innerHTML = '<i class="ph ph-trash"></i>';
    if (titleEl) titleEl.textContent = "Thùng rác trống";
    if (descEl)
      descEl.textContent = "Các ghi chú bạn xóa sẽ xuất hiện tại đây.";
    if (btnEl) btnEl.classList.add("hidden"); // Ẩn nút tạo ghi chú trong Thùng rác
  } else if (state.currentFilter === "archive") {
    if (iconEl) iconEl.innerHTML = '<i class="ph ph-archive-box"></i>';
    if (titleEl) titleEl.textContent = "Kho lưu trữ trống";
    if (descEl)
      descEl.textContent = "Các ghi chú được lưu trữ sẽ xuất hiện tại đây.";
    if (btnEl) btnEl.classList.add("hidden"); // Ẩn nút tạo ghi chú trong Lưu trữ
  } else if (state.currentFilter === "favorites") {
    if (iconEl) iconEl.innerHTML = '<i class="ph ph-star"></i>';
    if (titleEl) titleEl.textContent = "Chưa có ghi chú đã ghim";
    if (descEl)
      descEl.textContent =
        "Nhấn vào biểu tượng ghim trên thẻ ghi chú để giữ ở đầu trang.";
    if (btnEl) btnEl.classList.add("hidden");
  } else {
    if (iconEl) iconEl.innerHTML = '<i class="ph ph-note-blank"></i>';
    if (titleEl) titleEl.textContent = "Chưa có ghi chú nào";
    if (descEl)
      descEl.textContent = "Bắt đầu lưu giữ ý tưởng và công việc của bạn.";
    if (btnEl) {
      btnEl.innerHTML = '<i class="ph-bold ph-plus"></i> Tạo ghi chú đầu tiên';
      btnEl.classList.remove("hidden");
      btnEl.onclick = () => openEditor();
    }
  }
}
// 9. Đóng tất cả các Modal (bao gồm nút X của Auth Modal) & click ra ngoài nền mờ
document
  .querySelectorAll(".close-modal-btn, #closeAuthModalBtn")
  .forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      if (targetId) {
        document.getElementById(targetId)?.classList.add("hidden");
      } else {
        btn.closest(".modal-overlay, .modal")?.classList.add("hidden");
      }
    });
  });

// Đóng modal khi bấm vào vùng nền đen mờ xung quanh
document.getElementById("authModal")?.addEventListener("click", (e) => {
  if (e.target.id === "authModal") {
    e.target.classList.add("hidden");
  }
});
