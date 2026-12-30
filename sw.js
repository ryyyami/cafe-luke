/* Cafe Luke — service worker (app shell cache + v25 Web Push · v26 Viber open button · v27 remove list-staff RPC · v28 admin monthly calendar · v29 hand-drawn custom icons + app icon badge · v30 iOS setAppBadge default 1 · v31 announcements tab + Web Push · v32 cashier daily checklist + carry-over + admin report push · v33 finished-to-raw auto order link + A–Z sort toggle + Checklist tab page · v34 in-house finished-product group pinned on top of stock · v35 admin-only live time line on day schedule · v36 sheet sync warning details expanded in log · v37 Daily Checklist open to all active staff · v38 Only back-up saves qty 0 (unopened count) · v39 Checklist date picker (per-date cumulative check state) + prev-night → next-morning carry-over · v40 Staff positions managed in-app (staff_positions table · Baker default) + announcement recipient groups follow positions dynamically · v41 Bakery part/category in Inventory & Orders + phone number format 0000-000-0000 · v42 local stores (barista · kitchen · bakery, Korea-shipping excluded) all show the whole store's items ('같은 가게 · 나머지 재고') · v43 staff resignation date (staff.resign_date · admin-only · blocked from the next day in Manila time: login · announcements · shift-change candidates · Staff tab badge · admin-only monthly calendar read-only '이름 퇴사 예정' entries) · v44 weekly schedule check flow (Friday 15:00 notice → staff Looks good / Needs changes with free-text reason → admin confirmed/pending/change-request tabs + handled checklist + red unread markers → Saturday reminder to unconfirmed only · Sunday 12:00 final reminder to all active staff · Sunday 15:00 auto-lock · v45 change-request cutoff Sunday 12:00 (Needs changes closes at Sun 12:00 PM, Looks good stays open until Sun 15:00 lock) + handled (admin_done) change requests excluded from change-request counts + visible ✓ on the admin Handled checkbox)) · v46 admin-only Baking recipe tab + server-side filter (baking / baking:* recipe docs returned only to role = 'admin' — staff · admin_readonly never receive them) · v47 Recipe tab moved before Manual tab in the bottom nav (admin · admin_readonly · staff) · v48 checklist roles Cashier | Barista | Kitchen in the existing Checklist tab (Barista · Kitchen Morning/Afternoon/Evening only · same 3 items every shift · no Night) + Kitchen 'Stocks Refill' memo field saved with the report + admin push/card label by role + Staff tab sorted A–Z with the admin · admin_readonly · staff accounts pinned at the bottom · v49 weekly hourly-rate snapshots (per-week rate saved on the viewed week only — earlier weeks never change, later weeks inherit · staff_weekly_rates + update_staff_rate(p_week_start)) + admin 🔔 All Staff Daily Reports grouped by position (latest report per role shown · expand to see earlier reports) · v50 navigation cleanup: Inventory tab gets a top 3-way segment (Inventory | Orders | Catalog · admin · admin_readonly only · staff sees Inventory only) · separate Orders tab removed (old orders route opens Inventory > Orders sub-tab) · separate Payroll tab removed and merged into a bottom payroll card inside the Schedule tab (v49 weekly rate inputs · total pay · copy as text kept · staff never sees payroll) · admin · admin_readonly bottom nav = 6 tabs (Schedule · Inventory · Checklist · Recipe · Manual · Staff) with 📋 Checklist tab (full v48 multi-role checklist · admin can also submit · admin_readonly view only) · Schedule main-screen 'Next week's schedule check' banner removed — schedule check lives only inside the 🔔 notifications (announcements) panel · v51 🎬 Reels content pipeline tab (admin = 7 bottom tabs Schedule · Inventory · Checklist · Reels · Recipe · Manual · Staff · Social Media position staff = 6 tabs) · Social Media default staff position · reels projects (name · shoot date · upload date · source video link · Google Drive upload link · label · uploaded toggle) · green uploaded blocks / gray pending blocks · label filter + label add/edit/delete · ⠿ pointer drag-and-drop reorder (touch + mouse) · shoot/upload dates on the monthly calendar (admin + Social Media staff only · admin_readonly and other staff never receive reels data) · COVERAGE_GAP sheet-sync warning removed on the server and filtered out in the app (logs · warning counts) · v52 payroll worked-hours manual override in the Schedule integrated payroll card (admin taps hours to edit actual worked hours for one week · small 'manual' chip on overridden rows · reset to auto · staff_weekly_hours + upsert_staff_weekly_hours · admin only · admin_readonly read-only · staff never sees payroll) · v53 recent sync logs section collapsible in the sheet sync modal (default collapsed · header shows log count + latest status/time + visible warning count · tap header to expand/collapse · S.syncLogOpen persists across re-renders · COVERAGE_GAP never counted or shown) · v54 weekly version history section hidden from the sheet sync modal (no 'Version history by week' list / restore buttons rendered · snapshots keep saving silently in the background · frontend-only, no SQL change) · v55 primary admin's own staff card (role === 'admin' · matched by signed-in staff id, not hard-coded) pinned at the very top of the Staff tab (above A–Z list · 'admin' and 'staff' accounts stay pinned at the bottom · frontend-only, no SQL change) · that top card drops the Info/Notes button and keeps only Account and Rename · single-row 6-icon quick launch (icon-only black outline SVG · aria-label + title): DMSS (dmss://) · Hejhome store (goqual://) · Remote PC (crd://) · Google Maps reviews (https://business.google.com/reviews, new tab) · Business Suite (fb-biz://) · FB Message (fb-messenger://) · admin_readonly · staff never see it · v56 quick-launch link fixes (Hejhome store → iOS Shortcut shortcuts://run-shortcut?name=Hejhome · Remote PC → https://remotedesktop.google.com/access (new tab) · Google Maps → https://maps.app.goo.gl/3BmZWCfPFrwvEUaG8?g_st=ic (new tab) · DMSS dmss:// · Business Suite fb-biz:// · FB Message fb-messenger:// unchanged · frontend-only, no SQL change) · v57 Schedule day header: for primary admin (role === 'admin') the 'N명 근무' / 'N on shift' count pill is replaced in place by a compact '수정' / 'Edit' pill button (pencil outline SVG · href https://docs.google.com/spreadsheets/d/14jB4joQwjDozNxTqc388ZhbgBNJbF_c66H4DIoArDOw/edit · target _blank rel noopener noreferrer · aria-label) · admin_readonly · staff keep the count pill and never get the sheet link · staff quick-launch Google Maps icon aria-label/title '구글맵' / 'Google Maps' · quick-launch Remote PC link https://remotedesktop.google.com/access?authuser=2 (Google account index 2 · new tab) · frontend-only, no SQL change) · v58 hide the orange 7-day × 24h availability mini-grid from the outer Staff tab staff-card (availability data and the 7×24 editor inside the Info/Notes modal are unchanged) + Schedule admin 수정/Edit button opens the Google Sheets iOS app via googlesheets:// scheme (same spreadsheet URL, no target _blank/rel) · frontend-only, no SQL change) · v59 Staff tab top action row: ⚙️ 포지션 관리 / Manage positions (left · soft ghost) and ＋ 직원 추가 / ＋ Add staff (right · black primary) side by side on ONE row (.staff-top-row 2-column grid · equal 46px height · 14px radius · 8px gap · no wrap at 390px/375px KO + EN · former tab shows the position-manager button alone across the row · admin_readonly · staff never see either) · frontend-only, no SQL change) · v60 🔔 admin notifications fix + simplify: (1) FIX -- request cards were invisible in the bell modal whenever the sheet content exceeded max-height:88vh (e.g. live admin with schedule-check + order-needed + daily reports + push cards) because .req-list (overflow-x:hidden -> overflow-y:auto -> automatic min-height:0) was the only flex child that could shrink and collapsed to 0px height -> .modal-sheet > * { flex-shrink: 0; } so children keep their height and the sheet scrolls (2) admin bell now has ONLY two tabs -- 받은 요청 / Received (staff already agreed: shift_swap · day_off_swap · draft_adjustment accepted/approved_pending_sheet/mismatch/applied/rejected + cover confirmed/declined/expired, Approve/Reject buttons on accepted) and 승인 대기 / Waiting approval (still pending on the coworker: shift_swap · day_off_swap · cover pending, pill '상대방 수락 대기' / 'Waiting for coworker', no buttons) -- default tab is 받은 요청, the old 내 신청 / My requests tab is removed for admins only (staff view unchanged) (3) admin schedule blocks/badges that carry a request are now tappable — openBellTab jumps straight to the bell tab: accepted → 받은 요청 / Received (Approve · Reject right there), pending → 승인 대기 / Waiting approval · v61 📐 Galaxy/Android 360px horizontal-overflow hardening (frontend-only, no SQL change): html, body max-width 100% + overflow-x: clip (no scroll container -> sticky topbar / fixed tabbar & modal sheets stay); reels add/edit modal 2-column shoot/upload date grid -> minmax(0, 1fr) + label chips wrap (long label chip + date field no longer spill past the sheet); form-row 2-column grid -> minmax(0, 1fr) + min-width: 0 inputs/selects (Android date/select intrinsic widths); seg buttons / day-strip / stock-actions / req-kind-btns / pay-row / order-actions / staff-actions / cal-actions grids -> minmax(0, 1fr); ≤380px: checklist shift tabs (Afternoon ✓) and role tabs font fit without clipping · v62 kitchen order rules (2026-12-26 handwritten kitchen ordering standards + chicken_pop 1:N raw-material link): inventory_items gets order_mode ('auto' default = old rules unchanged | 'reorder' = order only when qty <= threshold, then fixed order_qty, no top-up-on-the-way | 'weekly' = always ordered every week regardless of stock — fixed weekly-purchase items · chicken_pop Sunday fixed order) and order_as_extra jsonb (one finished item -> extra raw materials: chicken_pop -> Frying Mix 2 / Chicken Frying Mix 1, each routed to its own vendor card) · get_app_data returns both fields · app falls back to old behaviour when the fields are absent (safe before the SQL is run) · ruleText shows '기준 N 이하 → M 주문' / '매주 고정 주문 N' · weekly items excluded from the admin low-stock bell alert · linked rows show non-kg units as 'N Name' in the order message (kg rows keep 'Name (N kg)') · cache v62 · v63 orders → stock bulk add (admin only · Inventory > Orders · supplier card): check only the items actually ordered (checkbox default UNCHECKED · Select all / Clear selection toggles · qty 0 rows and merged rows disabled) → '선택 N개 재고에 +추가' button (disabled at 0) → confirm modal 'Name: now → new (+N)' → saves with the existing update_inventory_batch RPC (frontend-only, no SQL change) · per-supplier draft (checked rows + −/+ stepper quantities) persisted in localStorage (cafe_luke_order_draft_v1, admin only) across reloads with '임시저장됨' badge + 초기화 reset · succeeded rows are removed from the draft after a successful add to prevent double-adding · linked finished→raw rows add to the matched target inventory item, unmatched/ambiguous linked rows show '수동 반영 필요' and are never guessed · order message copy unchanged · admin_readonly · staff never see checkboxes/buttons · all displayed timestamps/dates fixed to Asia/Manila (UTC+8, no DST) regardless of device timezone (fmtDocDate · fmtSyncTime · fmtAnnWhen · fmtDeadlineAt via manilaParts; shiftTsMs · dayStartMs · demoShiftTs · demoManilaToday and calendar date arithmetic Manila/UTC-based; window.CAFE_LUKE_TIME read-only hook) · cache v63 · v64 🎬 Reels tab top shortcut bar (.reels-shortcuts · directly under .reels-head, before the add button and label filters · same visibility as the Reels tab — admin · Social Media position staff only · admin_readonly · other positions get no Reels tab): 📂 드라이브 Reels / 📂 Drive Reels → Cafe Luke _ Reels Google Drive folder https://drive.google.com/drive/folders/1xPQ4f-1w_x8_7lnIUbjzbRF2pvyaQP2P (new tab · rel noopener) · 📸 인스타 릴스 / 📸 Instagram Reels → https://www.instagram.com/cafeluke_official/reels/ (new tab · rel noopener) · 🎬 업로드 체크리스트 / 🎬 Upload checklist → pickle://mini-app?id=6ab2e7e8-9117-45dc-864c-1b779e4a10f6 (Cafe Luke 릴스 체크리스트 mini-app · custom scheme, no target) · flex-wrap wrap · min-width 0 · overflow-wrap anywhere · wraps cleanly at 360px Galaxy width with zero horizontal overflow · frontend-only, no SQL change · cache v64 · v65 orders list weekly usage badge (Inventory > Orders · admin · admin_readonly view): every item row on an order card shows, right ABOVE the item name, a small pill of how much the item needs per week (.order-usage · 10.5px 800 · orange tint · wraps at 360px) · priority: (1) usage text parsed from inventory_items.note — '1주 12개 사용' -> '주 12개' · '1주 5½~6개 사용' -> '주 5½~6개' · '2주 1개 사용' -> '2주 1개' · '1달 1개 사용' -> '월 1개' · '주 1팩 소모' -> '주 1팩' · '1주 10판(5판 2번) 사용' -> '주 10판(5판 2번)' · '1주 1kg 사용' -> '주 1kg' (2) order_mode 'weekly' — quantity from the note tail ('· 흰양파 3~4kg (하한 3kg)' -> '매주 3~4kg' · '· 바나나 1송이' -> '매주 1송이'), else order_qty + unit -> '매주 7kg' (3) order_mode 'auto' + target (weekly target) -> '목표 6' (4) reorder without a usage note, or items with no quantity (Parsley · Bay Leaf) -> nothing shown · linked finished->raw rows: weekly finished item (weekly raw-material link) shows the row's order kg/unit -> '매주 2.5kg' · '매주 2pack'; otherwise the finished item's note usage before the arrow ('10봉지 ->' -> '주 10봉지' · '9봉지 ->' -> '주 9봉지'; pack specs like '30pcs' excluded) · merged rows (Cooking Oil etc.) join the distinct values of their source items with ' · ' · display only — order quantity steppers, checkboxes, localStorage draft, order message copy and DB unchanged · helper functions orderUsageFromNote / orderUsageWeeklyTail / orderUsageSourcePack / orderUsageOfItem / orderUsageText / orderUsageHtml · row gets order_mode from computeOrders · i18n key orderUsageLabel (aria-label only) · frontend-only, no SQL change ·  · v66 orders list weekly usage badge moved INLINE beside the current-stock line (Inventory > Orders · admin · admin_readonly view): the v65 .order-usage pill no longer sits on its own line above the item name — it is placed at the LEFT of the .order-meta line, on the same row as the current quantity, reading '주 2개 현재 1' (weekly-usage badge first on the left · '현재 N' on the right) · linked finished->raw rows read '[매주 2.5kg] 완제품 2' (usage badge left of the linked reason/note) · items without weekly usage keep the plain '현재 N' line · .order-meta is flex-wrap wrap + align-items baseline + gap 3px 6px, .order-meta-text flex 1 1 0 min-width 0, .order-usage flex 0 1 auto padding 0 6px line-height 1.5 max-width 100% → shorter cards, natural wrap, zero horizontal overflow at 360px (incl. 112% font scale) · .order-usage is now an inline <span> inside .order-meta (was a <div> above .order-name) · usage parser / priority unchanged (note → weekly → auto target → none) · v63 checkboxes / draft / steppers / copy message unchanged · v66 also excludes 2 staff from PAYROLL (급여계산기) only: Schedule bottom payroll card rows, total hours / total pay and the copy-pay text all come from computePayroll, which skips them via isPayrollExcluded(st) (payrollExcludeHash · PAYROLL_EXCLUDED_HASHES — FNV-1a 32bit hashes of trimmed lowercase id / name, so no staff names are written in the public repo, per the v52 PII rule) · computeServerPayroll skips them too · Schedule · Staff · shift data for those staff untouched · frontend-only, no SQL change · cache v66 · v67 payroll late / overtime 30-minute adjustments (Schedule timetable · shift blocks · sheet sync untouched — ONLY inside the Schedule-bottom Payroll (급여계산기) card): every staff row in a selected week (role === 'admin' only) gets two thumb-friendly 30-minute steppers — Late (지각 −0.5h, pink when active) and Overtime (초과 +0.5h, green when active) · tap + or − → immediate optimistic update of that staff row's 실근무 hours, pay (hourly rate × adjusted hours), total hours / total pay and the 📋 copy-as-text output, then saved via upsert_staff_weekly_adjustment(p_token, p_staff_id, p_week_start, p_late_min, p_ot_min, p_note) (admin only · admin_readonly · staff forbidden · absolute minutes · multiples of 30 · 0–10080) · new table staff_weekly_adjustments (week_start × staff_id · late_min · ot_min · note ≤ 120 chars · RLS ON + anon/authenticated revoke · RPC only · SQL in downloads/cafe-luke-v67-late-ot-sql.txt) — frontend falls back gracefully before the SQL runs (missing array = zeros · failed save rolls back to the last server-confirmed value and toasts 'run the v67 SQL first') · result line under each row: '실근무 48.5h = 기본 48h + 커버 +2h + 초과 1h − 지각 0.5h' (plain '실근무 48h' when unchanged) + optional memo button (예: '12/29 지각 30분', modal sheet) + ↺ reset when adjusted · final hours = max(0, (v52 manual worked hours ?? schedule auto hours incl. confirmed cover) − late + OT) · 📋 copy text shows the breakdown only when adjusted: 'Sam(기본 48h + 초과 1h − 지각 0.5h = 48.5h) ₱4,850' (unchanged v52 format otherwise) · 4주 전체 (All 4 weeks) view shows read-only 결과 lines (실근무 + basis + OT − late · note) with no steppers · admin_readonly reads only · staff receives 0 bytes (get_app_data adds staff_weekly_adjustments + payroll late_min/ot_min/adj_note only in the admin · admin_readonly branch) · v66 payroll exclusion (isPayrollExcluded — FNV-1a hashes) kept in computePayroll · computeServerPayroll · totals · copy text · demo store mirrors the new RPC (demoVersion 29) · demo · live seed · helpers payAdjFor / setLocalWeeklyAdj / payAdjStep / payAdjReset / payAdjSave (per staff+week promise chain) / payAdjNoteModalHtml / submitPayAdjNote / payAdjCtlHtml / payAdjEqParts · i18n KO + EN · cache v67 · v68 payroll bonus / deduction (₱) + sheet AU · AV one-way sync (Sheet → App): inside the same Schedule-bottom Payroll card, below the Late / OT 30-minute steppers, every staff row (role === 'admin' · single selected week) gets one full-width Bonus / Deduct ₱ row — label + − / + quick buttons (±₱100 · PAY_BONUS_STEP) + a tappable amount button ('₱0' neutral · '+₱500' soft green · '−₱300' soft pink) that opens a small modal (payBonusModalHtml · openPayBonusModal · submitPayBonus) to type the exact amount (−₱100,000 … ₱100,000) · formula line matches the sheet =((AS+AU)*AT)+AV: '실근무 18.5h (시급 ₱72.5) + 보너스 ₱500 = ₱1,841.25' (deduction: '− 공제 ₱300') · pay = max(0, final_hours × rate + bonus) · ↺ 초기화 resets late · OT · bonus · memo · 📋 copy text appends ' + 보너스 ₱500' / ' − 공제 ₱300' when non-zero · 4주 전체 sums bonus read-only · admin_readonly read-only (payBonusRoHtml) · staff gets 0 bytes · sheet sync (Apps Script v68 · sync_payroll_adjustments_from_sheet) writes AU (net hours → ot_min / late_min in minutes) + AV (→ bonus_php) with source = 'sheet' and clears only sheet-managed rows when blank — app edits set source = 'app' · '📊 시트' tag on sheet-sourced rows · upsert_staff_weekly_adjustment gains p_bonus_php (default 0) · late_min / ot_min constraints relaxed to any integer minute 0–10080 · staff_weekly_adjustments gains bonus_php numeric(10,2) default 0 + source ('app' | 'sheet') · SQL in downloads/cafe-luke-v68-au-av-bonus-sql.txt (single file supersedes v67 SQL) · Apps Script in downloads/cafe-luke-apps-script.txt · helpers payBonusRound / payBonusText / payBonusCtlHtml / payBonusRoHtml / payFormulaText · i18n KO + EN · frontend falls back gracefully before the SQL runs (missing bonus_php = 0 · failed save rolls back · toasts 'run the v68 SQL first') · cache v68 · v69 sheet sync conflict auto-apply + one-tap '이대로 진행 (오키)' override: when the sheet has conflicts (UNKNOWN_STAFF · SHIFT_TOO_SHORT · OVERLAP_STAFF · NON_CONTIGUOUS · EMPTY_DAY · SHIFT_TOO_LONG) the sheet is applied as written and only a check-needed notice is raised (Apps Script v69 sends p_force = true · p_allow_unknown = true · server hard guards stay blocking: WEEK_TAB_BAD · WEEK_OUT_OF_WINDOW · BAD_LAYOUT · LEGACY_LAYOUT · BAD_POSITION · HOUR_LABEL_MISMATCH · BAD_NAME · BAD_CELL_VALUE · MULTIPLE_NAMES_IN_CELL · EMPTY_WEEK) · in the 🔄 시트 동기화 / 이력 modal the latest log of each week drives a conflict panel: blocked with only soft conflicts → '{reason}로 충돌했어요. 그래도 이대로 진행할까요?' + [이대로 진행 (오키)] (liveApi.adminForceApplyScheduleSync → admin_force_apply_schedule_sync on the blocked log payload → applied right away; no payload / SQL missing → requestScheduleSync(force) → '강제 반영 요청됨 — 다음 동기화 때 적용돼요') + [닫기] · applied with conflicts → '{reason}로 충돌이 있었지만 그대로 반영했어요.' + [확인 (오키)] (ack per week + count in localStorage cafe_luke_sync_ack_v1) · 🔔 bell alert '시트 동기화 확인 필요 · 반영됨 · 확인 필요 · 충돌 N건' for applied conflicts (admin only · hidden after ack) · admin_readonly read-only · staff 0 bytes · helpers SYNC_CONFLICT_CODES / syncConflictItems / syncConflictReason / syncConflictPanelHtml / doOverrideSync (data-action overrideSync) / queueForceSync / ackSyncConflict (data-action ackSyncConflict) / syncConflictAcked · SQL in downloads/cafe-luke-v69-force-sync-sql.txt (schedule_sync_logs.payload · schedule_sync_requests.force_override · p_force on _apply_schedule_sync / sync_schedules_from_sheet · admin_force_apply_schedule_sync · get_app_data conflict_count) · Apps Script in downloads/cafe-luke-apps-script.txt (ALLOW_CONFLICTS · '반영됨 · 확인 필요' mail) · cache v69 · v70 sheet-sync conflict panel polish + ack badge fix (frontend-only, no SQL change): (1) button labels drop the casual '(오키)' suffix — KO [이대로 진행] / [확인] · EN [Apply anyway] / [Confirm] (2) tapping [확인] (ackSyncConflict) now calls render() as well as renderModal() so the header 🔔 bell badge (bellUnreadTotal) and the iOS app icon badge (syncAppBadge) drop from 1 to 0 immediately instead of staying stuck until a full reload (localStorage cafe_luke_sync_ack_v1 week+count ack unchanged · acked count matches get_app_data's conflict_count = _sync_conflict_count) · cache v70 · v71 🔔 sync-conflict alert card gets an inline [확인] (Confirm) button (frontend-only, no SQL change): the '시트 동기화 확인 필요' card in 🔔 stays a tappable card (opens 🔄 시트 동기화 / 이력) but now carries a right-side primary [확인] button (data-action ackSyncConflict · data-week · data-count) that acks the week+count (localStorage cafe_luke_sync_ack_v1) and re-renders both the app (render(): header 🔔 badge bellUnreadTotal + app icon badge syncAppBadge → 0) and the open bell modal (renderModal()) on the spot — the card disappears without opening the sync modal · fixes the 2026-12-21 conflict alert that could never be dismissed because its log had rolled past the 50-log limit so no [확인] existed anywhere · syncConflictItems(logs) now also appends a compact summary 'applied' panel (week · N conflicts applied as-is · detail log rolled past the latest 50) for any week in get_app_data schedule_sync.by_week / last with conflict_count > 0 that is not among the loaded logs and not yet acked — with the same [확인] button · card body is a div[role=button] (Enter/Space works) so the inner button is valid HTML · i18n syncConflictAppliedSummary / syncConflictDetailRotated KO + EN · cache v71 */
var CACHE = 'cafe-luke-v71';
var SHELL = [
  './',
  './index.html',
  './config.js',
  './demo-data.js',
  './manifest.json',
  './assets/luke-logo.png',
  './assets/luke-symbol.png',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icons/bell.png',
  './assets/icons/schedule.png',
  './assets/icons/payroll.png',
  './assets/icons/inventory.png',
  './assets/icons/orders.png',
  './assets/icons/manuals.png',
  './assets/icons/recipes.png',
  './assets/icons/staff.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Supabase RPC 등 외부 요청은 손대지 않음

  // 페이지 이동은 네트워크 우선 → 오프라인일 때 캐시된 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  // config.js 는 서버에서 바꾸면 바로 반영돼야 하므로 네트워크 우선
  if (url.pathname.slice(-10) === '/config.js') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }

  // 정적 파일은 캐시 우선 → 없으면 네트워크에서 받아 캐시
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});

/* ----- v25: Web Push (OS 푸시 알림) ----- */
self.addEventListener('push', function (event) {
  var data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    try { data = { body: event.data ? event.data.text() : '' }; } catch (e2) { data = {}; }
  }
  var title = data.title || 'Cafe Luke';
  var options = {
    body: data.body || '',
    icon: './assets/icon-192.png',
    badge: './assets/icon-192.png',
    tag: data.tag || undefined,
    data: { url: data.url || './' }
  };
  var tasks = [self.registration.showNotification(title, options)];
  /* v30: Badging API — 푸시 수신 시 앱 아이콘 배지
     iOS 16.4+ PWA 는 숫자 없는 setAppBadge() 로는 홈 화면 빨간 배지가 안 뜨므로
     data.badge 가 양의 정수면 그 값, 아니면 기본 1 을 넘긴다 */
  try {
    if (self.registration && typeof self.registration.setAppBadge === 'function') {
      var n = data.badge;
      var badgeCount = (typeof n === 'number' && isFinite(n) && n > 0 && Math.floor(n) === n) ? n : 1;
      var p = self.registration.setAppBadge(badgeCount);
      tasks.push(Promise.resolve(p).catch(function () {}));
    }
  } catch (e) {}
  event.waitUntil(Promise.all(tasks));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = './';
  try {
    var d = event.notification.data || {};
    if (d.url) target = d.url;
  } catch (e) {}
  var absUrl = new URL(target, self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url && c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) {
          return c.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(absUrl);
      return null;
    })
  );
});
