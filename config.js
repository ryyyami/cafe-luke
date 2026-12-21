/* Cafe Luke — Supabase connection config
 *
 * Supabase Dashboard → Project Settings → API 에서
 *   - Project URL
 *   - anon public key
 * 를 복사해 아래에 붙여넣으면 실시간 DB 모드로 전환됩니다.
 *
 * 비워 두면(index.html만 열면) 로컬 데모 모드로 동작합니다.
 */
window.CAFE_LUKE_CONFIG = {
  SUPABASE_URL: "https://rlkmcddkxgvcmpsrlzpp.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_luXgIlAcPPaHJiveyLuEdg_XJoBtplG",
  // v25: Web Push VAPID 공개키 (공개용 키 — 비밀키는 절대 이 파일/저장소에 넣지 않는다)
  VAPID_PUBLIC_KEY: "BJj6CZWPrzLe1TPS4nB-IuqUySmBLORiyYQGDEFk5_mA1FvCqb0WceEa6cGfcBpUkgxYgxxJBVpRrRtp9dfTkkU"
};
