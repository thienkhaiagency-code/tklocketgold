// ============================================================
// Locket Gold Unlocker — Ultimate Edition (200+ Captions)
// Gộp 100 cap gốc + 100 cap mới (Đã fix lỗi cú pháp)
// ============================================================

const MEMBER_SINCE = "28/02/2026";

function safeJson(s, fb) { try { return JSON.parse(s); } catch { return fb; } }
function deepMerge(base, patch) {
  for (const k of Object.keys(patch)) {
    const v = patch[k];
    if (v && typeof v === "object" && !Array.isArray(v)
        && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      deepMerge(base[k], v);
    } else {
      base[k] = v;
    }
  }
  return base;
}
function setJsonString(e, k, patch) { e[k] = JSON.stringify(deepMerge(safeJson(e[k] || "{}", {}), patch)); }
function setStr(e, k, v) { e[k] = String(v); }

// ==================== FAKE SUBSCRIPTION DATA ====================
const fakeSub = {
  auto_resume_date: null, display_name: "locket_1600_1y", is_sandbox: true, ownership_type: "PURCHASED",
  billing_issues_detected_at: null, management_url: "https://apps.apple.com/account/subscriptions",
  period_type: "normal", price: { amount: 399000.0, currency: "VND" }, expires_date: "9999-12-31T23:59:59Z",
  grace_period_expires_date: null, refunded_at: null, unsubscribe_detected_at: null,
  original_purchase_date: "2026-02-28T00:00:00Z", purchase_date: "2026-02-28T00:00:00Z",
  store: "app_store", store_transaction_id: "2000001108724193",
};

const fakeEnt = {
  grace_period_expires_date: null, purchase_date: "2026-02-28T00:00:00Z",
  product_identifier: "locket_1600_1y", expires_date: "9999-12-31T23:59:59Z",
};

// ==================== CONFIG BLOCKS ====================
const FEATURE_GATES = {
  app_icon_picker: "enabled", camera_roll: "enabled", camera_theme: "enabled",
  locket_views: "enabled", long_captions: "enabled", longer_video: "enabled",
  unlimited_friends: "enabled", priority_support: "enabled", profile_badge: "enabled",
  remove_ads: "enabled", video: "enabled", custom_widget_frames: "enabled",
  streak_recovery: "enabled",
};

const UPSELL = { app_icon_picker: true, camera_roll: true, camera_theme: true, locket_views: true, remove_ads: true, custom_widget_frames: true };
const PAYWALL = { uid: "paywall_iutdyy", onboarding: false, after_sent_moment: false, on_foreground: false };
const ADS_OFF = {
  history_ads_mode: "off", history_ads_prefetch_count: "0", history_ads_prefetch_immediate: "false",
  history_ads_prefetch_reroute: "false", history_ads_dynamic_insertion: "false",
  history_ads_refresh_prefetch_on_foreground: "false", history_ads_floor_price: "0",
  history_ads_floor_price_att: "0", history_ad_log_displayed_on_background: "false",
  history_ads_debug_menu: "false", sentry_sample_rate: "0", sentry_network_tracing: "false",
  sentry_performance_tracking: "false", sentry_trace_sample_rate: "0", sentry_profiles_sample_rate: "0",
};
const CAMERA = {
  gold_max_duration: 45.0, goldMaxDuration: 45.0, max_duration: 45.0, maxDuration: 45.0,
  ultra_wide: true, ultraWide: true, volume_button: true, volumeButton: true,
  flash_button: true, telephoto: true, srgb: true, lanczos: true, quality_mbps: 0.6, qualityMbps: 0.6,
};
const CAMERA_ROLL = {
  gold_max_duration: 45.0, goldMaxDuration: 45.0, video_max_duration: 45.0, videoMaxDuration: 45.0,
  max_duration: 45.0, maxDuration: 45.0, trim_max_duration: 45.0, trimMaxDuration: 45.0,
  camera_roll_max_duration: 45.0, quality_mbps: 0.6, qualityMbps: 0.6, flash_button: true,
};
const LIVE_PHOTOS = { capture: true, viewing: true, catch_up: true, widget_looping_mode: "never" };
const CAMERA_FILTER = {
  allows_custom_filters: true, show_filter_button: true, sheet_enabled: true, open_sheet_immediately: true,
  sheet_filters: [
    { title: { en: "Goofy" }, filter_ids: ["okay_wig","influencer","looks_maxxing","toothless","bye_brows"] },
    { title: { en: "Looks" }, filter_ids: ["bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","bye_brows"] },
    { title: { en: "Celebrate" }, filter_ids: ["slimed","princess","disco_lights","cash_money","happy_birthday"] },
    { title: { en: "Cute" }, filter_ids: ["cutesy","sticker_face","flower_crown","love_bug"] },
    { title: { en: "Costumes" }, filter_ids: ["wedding","cowboy_cowgirl","giraffe","clown"] },
    { title: { en: "Holidays" }, filter_ids: ["easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"] },
  ],
  picker_filters: [
    "okay_wig","influencer","looks_maxxing","toothless","bye_brows","bowling_ball","blonde_bleached",
    "beard","bob_cut","buns","tatted","mohawk","braces","slimed","princess","disco_lights","cash_money",
    "happy_birthday","cutesy","sticker_face","flower_crown","love_bug","wedding","cowboy_cowgirl",
    "giraffe","clown","easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face",
    "sweet_hearts","elf_cutout","santa_cutout","frosty",
  ],
};
const CAMERA_TOGGLES = {
  camera_roll_preview_enabled: "true", camera_roll_video_enabled: "true", camera_roll_video_upload_enabled: "true",
  internal_camera_roll_video_upload_enabled: "true", longer_camera_roll_videos_enabled: "true",
  video_sound_enabled: "true", microphone_enabled: "true", camera_microphone_enabled: "true",
  audio_session_deactivation_enabled: "true", zoom_enabled: "true", upload_main: "false",
  upload_main_image_quality: "0.6", upload_main_image_size: "1440",
  upload_thumbnail_image_quality: "0.8", upload_thumbnail_image_size: "1020",
};
const FRIEND_LIMITS = {
  max_friends_count: "999999", friend_limit_mode: "0", soft_friend_limit_threshold_count: "999999",
  show_friend_limit_on_cam: "false", signup_max_friends_count: "999999", celebrity_inbox_limit: "999999",
  friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
  friends_sheet_locket_count_config: JSON.stringify({ items: [{ threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 100, emoji: "💛" }, { threshold: 1000, emoji: "🌟🌟" }] }),
  friend_locket_count_config: JSON.stringify({ items: [{ threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 100, emoji: "💛" }, { threshold: 1000, emoji: "✨💗✨" }] }),
  new_friends_monitoring_enabled: "true", improved_friend_suggestions: "true", show_friend_suggestions_by_default: "true",
  emoji_friend_suggestions: "true", prompt_contact_permissions_on_search: "true", populate_phone_numbers_from_suggest_friends: "true",
  hide_friends_enabled: "true", hide_invite_links: "false", hide_skip_contacts: "true", show_all_contacts: "true",
  show_invite_suggestions: "true", show_no_friends_bottom_sheet: "false", signup_allow_skip_add_friends: "true",
};
const MOMENTS_CHAT = {
  moment_views_enabled: "true", moment_views_v2: "true", record_moment_views: "true", notify_moment_views: "true",
  get_moment_views_as_cloud_function: "true", moment_reactions_v2: "true", chat_reactions_enabled: "true",
  conversation_reactions: "true", typing_indicators_enabled: "true", unsend_message_enabled: "true",
  reply_prototype_enabled: "true", messages_integration: "true", conversations_enabled: "true",
  fetch_moments_in_conversation: "true", hide_chat_button: "false", groups_enabled: "true",
  send_to_self_only_mode: "always_enabled", time_travel_rewind_v2_enabled: "true", calendar_delete_moment_enabled: "true",
  calendar_rewind_enabled: "false", locket_yearbook_story_sharing_encouraged: "true", rollcall_enabled: "true",
  rollcall_comment_actions: "true", rollcall_profile_button: "true", rollcall_prompt_export_after_share: "true",
  rollcall_confirm_skip_tagging: "false", rollcall_tap_to_tag_enabled: "false",
};
const UI_WIDGET = {
  widget_frame_event_max_images: "5", android_widget_frame_event_enabled: "true", widget_badge_enabled: "true",
  widget_badge_v2: "true", widget_stale_state_enabled: "false", widget_last_sent_indicator: "false",
  widget_sync_token_reload_mode: "clearTokenNever", live_activity_onboarding: "true",
  live_activity_onboarding_variant: "friending", register_live_activity_push_to_start_token: "true",
  live_activity_remove_stale_start_token: "true", notification_preferences_live_activities: "true",
  notification_preferences: "true", notification_reply_body_visible: "true", prompt_notification_permissions_after_friending: "true",
  activity_bar_enabled: "true", journal_activity_bar_enabled: "true",
  qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
  custom_profile_pics: "true", profile_menu_v2_enabled: "true",
};
const SYSTEM_CACHE = {
  cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
  cdn_domain_replacements_video: "true", storage_bucket: "gs://locket-img", storage_bucket_video: "gs://locket-video",
  image_cache_max_age_sec: "157680000", image_cache_max_size: "400000000", history_cache_age_days: "1000",
  user_cache_max_age_sec: "691200", friends_cache_max_age_sec: "2592000", image_fetch_cache: "true",
  image_cache_use_shared: "true", use_doc_dir_for_image_cache: "true", efficient_history_cache_invalidation: "true",
  timestamp_based_history_fetches: "true", get_latest_moment_v2: "true", fetch_users_from_cloud_function: "true",
  refresh_interval: "60", firestore_refresh_v2: "true", firestore_refresh_v3: "true", keychain_access_retries: "true",
  blocked_users_cached_sync_enabled: "true", beta_features_enabled: "true", join_testflight_enabled: "true",
  safety_center: "true", help_center: "true", support_v2: "true", privacy_choices_setting: "true",
  request_att_permission: "true", invite_link_preview_variant: "4",
  share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
  share_history_prompt_enabled: "false", use_thumbnails_for_sharing: "true", use_thumbnails_in_timeline: "true",
  persist_onboarding_step: "true", onboarding_contact_permission_step: "true",
};
const OVERLAY = {
  overlay_navigator_enabled: "true", overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
  captions_enabled: "true", music_caption_enabled: "true", music_caption_song_preview_enabled: "true",
  link_caption_link_enabled: "true", overlay_dynamic_captions: JSON.stringify([
    "standard","poll","color_palette","review","music","location","weather","time","streak","star_sign",
    "party_time","locket_count","good_morning","goodnight","ootd","miss_you","custom","phunu_2010","halloween_2026"
  ]),
};

// ==================== CAPTIONS DATA ====================

const CAPTIONS_1 = [
  {
    section: "🎨 iutdyy",
    items: [
      { overlay_id: "caption:iutdyy_member", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0", "#DCCBFF"] }, icon: { data: "📅", type: "emoji" }, max_lines: 1, text: `Thành viên từ ${MEMBER_SINCE}`, localized_text: { en: `Member since ${MEMBER_SINCE}`, vn: `Thành viên từ ${MEMBER_SINCE}` }, text_color: "#183153", type: "static_content" } },
      { overlay_id: "caption:iutdyy", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0", "#DCCBFF"] }, max_lines: 1, text: "💻 iutdyy", text_color: "#183153", type: "static_content" } },
      { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", localized_text: { en: "Feeling Cute", vn: "Cảm thấy dthw" }, text_color: "#FFFFFFE5", type: "static_content" } },
      { overlay_id: "caption:cu", source: "remote", caption: { background: { colors: ["#FFD6A5", "#FFF1A8", "#FFC4D6"] }, max_lines: 1, text: "Cu 🐎", text_color: "#633B24", type: "static_content" } },
      { overlay_id: "caption:tuat", source: "remote", caption: { background: { colors: ["#2C1A0E", "#5D4037", "#D7A86E"] }, icon: { data: "🐕", type: "emoji" }, max_lines: 1, text: "Tuất", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:coffee_time", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Coffee Time!", localized_text: { en: "Coffee Time!", vn: "Giờ uống cà phê!" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:snake_vibes", source: "remote", caption: { background: { colors: ["#2E7D32", "#66BB6A"] }, icon: { data: "🐍", type: "emoji" }, max_lines: 1, text: "Snake Vibes", localized_text: { en: "Snake Vibes", vn: "Chất rắn" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:mixue_time", source: "remote", caption: { background: { colors: ["#FFF9C4", "#F8BBD0"] }, icon: { data: "🍦", type: "emoji" }, max_lines: 1, text: "Mixue Time!", localized_text: { en: "Mixue Time!", vn: "Giờ Mixue!" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:locket_time", source: "remote", caption: { background: { colors: ["#ECEFF1", "#B3E5FC"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Locket Time!", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:cinema_time", source: "remote", caption: { background: { colors: ["#1A237E", "#455A64"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "Cinema Time!", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dating_time", source: "remote", caption: { background: { colors: ["#E91E63", "#F44336"] }, icon: { data: "💕", type: "emoji" }, max_lines: 1, text: "Dating Time!", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:graduation_day", source: "remote", caption: { background: { colors: ["#1A237E", "#283593"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Happy Graduation Day!", localized_text: { en: "Happy Graduation Day!", vn: "Chúc mừng tốt nghiệp!" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:shopping_time", source: "remote", caption: { background: { colors: ["#B3E5FC", "#FFFFFF"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Shopping Time!", localized_text: { en: "Shopping Time!", vn: "Giờ mua sắm!" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:dinner_time", source: "remote", caption: { background: { colors: ["#FFCCBC", "#FF8A80"] }, icon: { data: "🍽️", type: "emoji" }, max_lines: 1, text: "Dinner Time!", localized_text: { en: "Dinner Time!", vn: "Giờ ăn tối!" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chilling_time", source: "remote", caption: { background: { colors: ["#E1BEE7", "#F8BBD0"] }, icon: { data: "🌴", type: "emoji" }, max_lines: 1, text: "Chilling Time!", localized_text: { en: "Chilling Time!", vn: "Giờ thư giãn!" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:du_an_ma", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "dự án ma", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cam_thay_hanh_phuc", source: "remote", caption: { background: { colors: ["#EC407A", "#F8BBD0"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Cảm thấy hạnh phúc", localized_text: { en: "Feeling Happy", vn: "Cảm thấy hạnh phúc" }, text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "🎨 General",
    items: [
      { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
      { overlay_id: "caption:link", source: "local", caption: { type: "link" }, overlay_type: "caption" },
      { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
      { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
      { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
      { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
      { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
      { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
      { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
      { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
      { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
      { overlay_id: "caption:live", source: "local", caption: { type: "live" } },
      { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } }
    ]
  }
];

const CAPTIONS_2 = [
  {
    section: "🎨 Tình yêu & Cơm chó 💕",
    items: [
      { overlay_id: "caption:em_nho_anhh", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E", "#FFB3C6"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
      { overlay_id: "caption:nho_anh_phien", source: "remote", caption: { background: { colors: ["#F0B5CB", "#F6D0DF", "#DCCAF0"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "nhớ anh tới mức hơi phiền", text_color: "#70445A", type: "static_content" } },
      { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
      { overlay_id: "caption:yeu_cuc_dang", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9", "#F6E5D2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "yêu cục dàng", text_color: "#754454", type: "static_content" } },
      { overlay_id: "caption:yeu_emmm", source: "remote", caption: { background: { colors: ["#F2AFC6", "#F7C9D9", "#E5CFF4"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "Yeu Emmm", text_color: "#70445C", type: "static_content" } },
      { overlay_id: "caption:yeu_anhhh", source: "remote", caption: { background: { colors: ["#B8C9F2", "#D5DDF8", "#E8CFF0"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "Yeu Anhhh", text_color: "#414C72", type: "static_content" } },
      { overlay_id: "caption:baby_love", source: "remote", caption: { background: { colors: ["#FFB6C1", "#FF69B4", "#FF1493"] }, icon: { data: "🧸", type: "emoji" }, max_lines: 1, text: "Baby Love 💖", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:muon_duoc_om", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "Muốn được ôm", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:cho_hun_mieng", source: "remote", caption: { background: { colors: ["#F3AFC7", "#F8D0D8", "#F4C9BB"] }, icon: { data: "😘", type: "emoji" }, max_lines: 1, text: "cho hun miếng coi", text_color: "#754252", type: "static_content" } },
      { overlay_id: "caption:me_anh_me_ngu", source: "remote", caption: { background: { colors: ["#C4C8EF", "#DED3F4", "#EBCDE4"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "mê anh hơn mê ngủ", text_color: "#4F4770", type: "static_content" } },
      { overlay_id: "caption:be_be_can_do", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "em bé cần được dỗ", text_color: "#812D4A", type: "static_content" } },
      { overlay_id: "caption:iu_thi_noi", source: "remote", caption: { background: { colors: ["#FFD166", "#FFE8A3", "#FFF3D0"] }, icon: { data: "🤭", type: "emoji" }, max_lines: 1, text: "iu thì nói, đừng có ngại", text_color: "#704510", type: "static_content" } },
      { overlay_id: "caption:iu_hong_thi_bao", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF9999", "#FFD1C9"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "iu hong thì bảo", text_color: "#812626", type: "static_content" } },
      { overlay_id: "caption:anh_thuong_em", source: "remote", caption: { background: { colors: ["#A0C4FF", "#BDE0FE", "#DFF3FF"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "anh có thương em thiệt hong", text_color: "#23466F", type: "static_content" } },
      { overlay_id: "caption:yeu_em_nhiem_vu", source: "remote", caption: { background: { colors: ["#B7E4C7", "#D8F3DC", "#F0FFF1"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "yêu em là nhiệm vụ cả đời", text_color: "#24563A", type: "static_content" } },
      { overlay_id: "caption:crush_nhin", source: "remote", caption: { background: { colors: ["#CDB4DB", "#E2CFEA", "#F3E5F5"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "crush nhìn em một cái là xong", text_color: "#593B68", type: "static_content" } },
      { overlay_id: "caption:ngoai_le_cua_em", source: "remote", caption: { background: { colors: ["#80CBC4", "#B2DFDB", "#E0F2F1"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "anh là ngoại lệ của em", text_color: "#205953", type: "static_content" } },
      { overlay_id: "caption:dang_ban_tuong_tu", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "Đang bận tương tư", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:mac_bay_tinh_yeu", source: "remote", caption: { background: { colors: ["#EE9CA7", "#FFDDE1"] }, icon: { data: "💘", type: "emoji" }, max_lines: 1, text: "Mắc bẫy tình yêu", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:minh_cuoi_nhau", source: "remote", caption: { background: { colors: ["#F0B8CD", "#F7D4DF", "#E7C9EF"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "hông ấy mình cưới nhau đi", text_color: "#70465B", type: "static_content" } },
      { overlay_id: "caption:wedding_time", source: "remote", caption: { background: { colors: ["#FFE4E1", "#E73C7E"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Wedding Time!", localized_text: { en: "Wedding Time!", vn: "Đám cưới nè!" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:tuong_love_hoa_ra_lop", source: "remote", caption: { background: { colors: ["#C9184A", "#FF4D6D", "#FFB3C6"] }, icon: { data: "❤️‍🩹", type: "emoji" }, max_lines: 1, text: "Tưởng love hoá ra lốp", text_color: "#64152F", type: "static_content" } }
    ]
  }
];

const CAPTIONS_3 = [
  {
    section: "🎨 Trend TikTok",
    items: [
      { overlay_id: "caption:hoi_chieu_troi_mua", source: "remote", caption: { background: { colors: ["#546E7A", "#263238"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Hồi chiều trời mưa...", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:con_vien_la_lan", source: "remote", caption: { background: { colors: ["#12C2E9", "#F64F59"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "côn viên lá làn", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:gian_dang_iu_hong", source: "remote", caption: { background: { colors: ["#3E2723", "#6D4C41", "#A1887F"] }, icon: { data: "🪳", type: "emoji" }, max_lines: 1, text: "Gián đáng iu hong", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:nau_xoi", source: "remote", caption: { background: { colors: ["#7B1FA2", "#E91E63", "#FFB74D"] }, icon: { data: "🙀", type: "emoji" }, max_lines: 1, text: "Nấu xói", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:co_tien_lam_phien_thien_ha", source: "remote", caption: { background: { colors: ["#0F0C29", "#302B63", "#F7971E", "#FFD200"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "Có tiền làm phiền thiên hạ", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:nguoi_im_lang_gap_nguoi_hay_noi", source: "remote", caption: { background: { colors: ["#232526", "#414345", "#6C7A89", "#B0BEC5"] }, icon: { data: "🤐", type: "emoji" }, max_lines: 1, text: "Người im lặng gặp người hay nói", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:roi_let_luon", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "rồi lét luôn", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:roi_gay_luon", source: "remote", caption: { background: { colors: ["#FF6EC7", "#7873F5", "#4ADEDE", "#FFE66D"] }, icon: { data: "🌈", type: "emoji" }, max_lines: 1, text: "rồi gay luôn", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:tuyet_doi_khong_nghe", source: "remote", caption: { background: { colors: ["#FF416C", "#FF4B2B"] }, icon: { data: "🙉", type: "emoji" }, max_lines: 1, text: "Tuyệt đối không nghe", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cha_nay_tu_luyen_ghe", source: "remote", caption: { background: { colors: ["#FFDEE9", "#B5FFFC", "#FAD0C4", "#FFD1FF"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "Cha này tự luyến ghê", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:co_bien_co_bien", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819", "#FFD200"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "Có biến có biến", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:hong_drama", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057", "#F27121"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Hóng drama", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cuoi_vcl_m_oi", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200", "#FFEE58"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười vcl m oi", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:vl_m_oi", source: "remote", caption: { background: { colors: ["#1F1C2C", "#928DAB", "#C9D6FF"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "vl m ơi?", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:noi_het_bi_mat_thi_co_yeu_hong", source: "remote", caption: { background: { colors: ["#EE9CA7", "#FFDDE1", "#C6FFDD", "#FBD786"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "Nói hết bị mật thì có yêu hong", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:flex_den_hoi_tho_cuoi", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💎", type: "emoji" }, max_lines: 1, text: "Flex đến hơi thở cuối", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:overthinking_vai_chuong", source: "remote", caption: { background: { colors: ["#2C3E50", "#4CA1AF"] }, icon: { data: "🤯", type: "emoji" }, max_lines: 1, text: "Overthinking vai chưởng", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chan_bo_may_di", source: "remote", caption: { background: { colors: ["#870000", "#190A05"] }, icon: { data: "🙄", type: "emoji" }, max_lines: 1, text: "Chan bố mày đi", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:oach_xa_lach", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🥬", type: "emoji" }, max_lines: 1, text: "oách xà lách", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:lai_phai_lo", source: "remote", caption: { background: { colors: ["#FBD3E9", "#BB377D", "#6A0572"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "lại phải lọ", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ua_alo_1", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "📞", type: "emoji" }, max_lines: 1, text: "Ủa alo", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:ke_chuyen_nghe_choi", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Kể chuyện nghe chơi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:hom_nay_toi_buon", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🥀", type: "emoji" }, max_lines: 1, text: "hôm nay tôi buồn", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:xinh_dep_tuyet_voi", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh đẹp tuyệt vời", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:tram_cam_nhe", source: "remote", caption: { background: { colors: ["#1F1C2C", "#928DAB"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Trầm cảm nhẹ", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chua_du_wow", source: "remote", caption: { background: { colors: ["#FF5349", "#EB0C00"] }, icon: { data: "⭐", type: "emoji" }, max_lines: 1, text: "Chưa đủ wow", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:boc_trung_sit_rit", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Bóc trúng sít rịt", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:hen_lam_moi_xui_duoc_vay_a", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "😅", type: "emoji" }, max_lines: 1, text: "Hên lắm mới xui được vậy á", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ra_duong_ne_moi_anh", source: "remote", caption: { background: { colors: ["#2196F3", "#1976D2"] }, icon: { data: "👤", type: "emoji" }, max_lines: 1, text: "Ra đường nể mỗi anh", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cung_cung_di", source: "remote", caption: { background: { colors: ["#FFC107", "#FFA000"] }, icon: { data: "🚀", type: "emoji" }, max_lines: 1, text: "Cũng cứng đi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:tuyet_doi_dien_anh", source: "remote", caption: { background: { colors: ["#455A64", "#263238"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Tuyệt đối điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:du_ba_khi_chua", source: "remote", caption: { background: { colors: ["#FF5722", "#E64A19"] }, icon: { data: "⚡", type: "emoji" }, max_lines: 1, text: "Đủ bá khí chưa", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ua_alo_2", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "❓", type: "emoji" }, max_lines: 1, text: "Ủa alo?", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cai_gi_vay_troi", source: "remote", caption: { background: { colors: ["#F44336", "#D32F2F"] }, icon: { data: "❗", type: "emoji" }, max_lines: 1, text: "Cái gì vậy trời", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:nay_la_het_cuu", source: "remote", caption: { background: { colors: ["#607D8B", "#455A64"] }, icon: { data: "❌", type: "emoji" }, max_lines: 1, text: "Này là hết cứu", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:qua_la_dien_anh", source: "remote", caption: { background: { colors: ["#26A69A", "#00897B"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Quá là điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  }
];

const CAPTIONS_4 = [
  {
    section: "🎨 Custom Chữ (Từ Web)",
    items: [
      { overlay_id: "caption:binh_minh", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "🌅", type: "emoji" }, max_lines: 1, text: "Bình minh rực rỡ", localized_text: { en: "Radiant Dawn", vn: "Bình minh rực rỡ" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:hoang_hon", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🌇", type: "emoji" }, max_lines: 1, text: "Hoàng hôn buông xuống", localized_text: { en: "Sunset Falls", vn: "Hoàng hôn buông xuống" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dem_khuya", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Đêm khuya tĩnh lặng", localized_text: { en: "Late Night Silence", vn: "Đêm khuya tĩnh lặng" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:buoi_trua", source: "remote", caption: { background: { colors: ["#F2994A", "#F2C94C"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng trưa chói chang", localized_text: { en: "Blazing Noon", vn: "Nắng trưa chói chang" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:do_mua", source: "remote", caption: { background: { colors: ["#4B79A1", "#283E51"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Đổ mưa rồi", localized_text: { en: "It's Raining", vn: "Đổ mưa rồi" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:troi_nang", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌤️", type: "emoji" }, max_lines: 1, text: "Trời đẹp quá đi", localized_text: { en: "Beautiful Sky", vn: "Trời đẹp quá đi" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:gio_lanh", source: "remote", caption: { background: { colors: ["#83A4D4", "#B6FBFF"] }, icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Gió lạnh về rồi", localized_text: { en: "Cold Wind Arrives", vn: "Gió lạnh về rồi" }, text_color: "#000000E6", type: "static_content" } }
    ]
  }
];

const CAPTIONS_5 = [
  {
    section: "🎮 Game Thủ",
    items: [
      { overlay_id: "caption:carry_khong", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "Carry không mấy ní", text_color: "#00FF00E6", type: "static_content" } },
      { overlay_id: "caption:top_1_server", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🥇", type: "emoji" }, max_lines: 1, text: "Top 1 Server", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:ganh_team", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "💪", type: "emoji" }, max_lines: 1, text: "Gánh Team", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:afk", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "Đang AFK", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:rank_bac", source: "remote", caption: { background: { colors: ["#C0C0C0", "#808080"] }, icon: { data: "🛡️", type: "emoji" }, max_lines: 1, text: "Rank Bạc", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:bo_do_game", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🎮", type: "emoji" }, max_lines: 1, text: "Bỏ đồ game rồi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chay_rank", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "📈", type: "emoji" }, max_lines: 1, text: "Cày rank", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:game_gi", source: "remote", caption: { background: { colors: ["#9C27B0", "#673AB7"] }, icon: { data: "❓", type: "emoji" }, max_lines: 1, text: "Game gì vậy?", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "☕ Đời Sống & Cà Khịa",
    items: [
      { overlay_id: "caption:het_tien", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Hết tiền rồi", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:di_lam", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "💼", type: "emoji" }, max_lines: 1, text: "Đi làm vì đam mê", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:met_moi", source: "remote", caption: { background: { colors: ["#BDC3C7", "#2C3E50"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Mệt mỏi vô cùng", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:muon_ngu", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "Muốn ngủ quá", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:an_gi", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "Ăn gì chưa?", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:toang_roi", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "Toang thật rồi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:khong_cam_xuc", source: "remote", caption: { background: { colors: ["#636363", "#A2AB58"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Không cảm xúc", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cuoi_xiu", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười xỉu", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:doi_roi", source: "remote", caption: { background: { colors: ["#FF5F6D", "#FFC371"] }, icon: { data: "😤", type: "emoji" }, max_lines: 1, text: "Dỗi rồi", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:khong_sao_dau", source: "remote", caption: { background: { colors: ["#D9A7C7", "#FFFCDC"] }, icon: { data: "🤷", type: "emoji" }, max_lines: 1, text: "Thật ra không sao đâu", text_color: "#000000E6", type: "static_content" } }
    ]
  },
  {
    section: "✨ Thời Trang & Check-in",
    items: [
      { overlay_id: "caption:ootd_moi", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "👗", type: "emoji" }, max_lines: 1, text: "OOTD hôm nay", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:check_in", source: "remote", caption: { background: { colors: ["#2196F3", "#1976D2"] }, icon: { data: "📍", type: "emoji" }, max_lines: 1, text: "Đã check-in", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:di_choi", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Đi chơi xa", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cafe", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Đi cafe chill", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:selfie", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "📸", type: "emoji" }, max_lines: 1, text: "Chụp tấm hình", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:hot", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Hôm nay hơi hot", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:xinh", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh đẹp tuyệt vời", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  }
];

const CAPTIONS_6 = [
  {
    section: "🎧 K-Pop & US-UK",
    items: [
      { overlay_id: "caption:kpop_1", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "💜", type: "emoji" }, max_lines: 1, text: "Borahae 💜", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:kpop_2", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Bias của lòng em", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:kpop_3", source: "remote", caption: { background: { colors: ["#FF416C", "#FF4B2B"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Comeback cực cháy", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:usuk_1", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🎸", type: "emoji" }, max_lines: 1, text: "Rock never dies", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:usuk_2", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🎵", type: "emoji" }, max_lines: 1, text: "Just vibing", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "⚽ Thể Thao",
    items: [
      { overlay_id: "caption:bong_da_1", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "⚽", type: "emoji" }, max_lines: 1, text: "Trái bóng tròn", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:bong_da_2", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🔴", type: "emoji" }, max_lines: 1, text: "MU vô địch", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:bong_ro", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🏀", type: "emoji" }, max_lines: 1, text: "Slam Dunk", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:esport", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "Vô địch Esport", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "📚 Học Đường & Deadline",
    items: [
      { overlay_id: "caption:hoc_1", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "📖", type: "emoji" }, max_lines: 1, text: "Sách vở ngập đầu", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:hoc_2", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Deadline dí tụt quần", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:thi_cu", source: "remote", caption: { background: { colors: ["#2C3E50", "#4CA1AF"] }, icon: { data: "📝", type: "emoji" }, max_lines: 1, text: "Mai thi rồi cứu", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:qua_mon", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "Qua môn rồi!", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:rot_mon", source: "remote", caption: { background: { colors: ["#8E0E00", "#1F1C18"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "Rớt môn rồi", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "🌙 Đêm Muộn (Late Night)",
    items: [
      { overlay_id: "caption:dem_1", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43"] }, icon: { data: "🌃", type: "emoji" }, max_lines: 1, text: "Thành phố về đêm", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dem_2", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Mất ngủ rồi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dem_3", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "🦉", type: "emoji" }, max_lines: 1, text: "Cú đêm chính hiệu", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dem_4", source: "remote", caption: { background: { colors: ["#2C3E50", "#3498DB"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Mưa đêm tâm trạng", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  },
  {
    section: "💔 Ngôn Tình & Drama",
    items: [
      { overlay_id: "caption:drama_1", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🥀", type: "emoji" }, max_lines: 1, text: "Tình yêu tan vỡ", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:drama_2", source: "remote", caption: { background: { colors: ["#C9184A", "#FF4D6D"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "Người thay lòng đổi dạ", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:drama_3", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Sóng gió tình trường", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:drama_4", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🖤", type: "emoji" }, max_lines: 1, text: "Trái tim băng giá", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:drama_5", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🎭", type: "emoji" }, max_lines: 1, text: "Kịch hay lắm", text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  }
];

const MEGA_CAPTIONS = [
  { section: "🎨 Anime & Manga", items: [
    { overlay_id: "c1", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Senpai chú ý em", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c2", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "⚔️", type: "emoji" }, max_lines: 1, text: "Sức mạnh tình bạn", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c3", source: "remote", caption: { background: { colors: ["#000000", "#434343"] }, icon: { data: "🌑", type: "emoji" }, max_lines: 1, text: "Bóng tối bao trùm", text_color: "#FF0000E6", type: "static_content" } },
    { overlay_id: "c4", source: "remote", caption: { background: { colors: ["#FFE000", "#799F0C"] }, icon: { data: "🍥", type: "emoji" }, max_lines: 1, text: "Làng Lá vô địch", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🖕 Chửi Khéo", items: [
    { overlay_id: "c5", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Hề hước thực sự", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c6", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Chịu đựng là đức tính", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c7", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🖕", type: "emoji" }, max_lines: 1, text: "Mày nói cái gì cơ?", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c8", source: "remote", caption: { background: { colors: ["#FF416C", "#FF4B2B"] }, icon: { data: "💩", type: "emoji" }, max_lines: 1, text: "Đồ rác rưởi", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💖 Thả Thính", items: [
    { overlay_id: "c9", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng đã có mũ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c10", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Em là vũ trụ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c11", source: "remote", caption: { background: { colors: ["#fc4a1a", "#f7b733"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Đốt cháy trái tim", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c12", source: "remote", caption: { background: { colors: ["#00b09b", "#96c93d"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Về nhà với anh", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🌿 Healing", items: [
    { overlay_id: "c13", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Một chút bình yên", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c14", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Nghe sóng biển nhé", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c15", source: "remote", caption: { background: { colors: ["#A8E063", "#56AB2F"] }, icon: { data: "🌿", type: "emoji" }, max_lines: 1, text: "Hít thở sâu nào", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🍕 Ẩm Thực", items: [
    { overlay_id: "c16", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "Trà sữa muôn năm", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c17", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🥖", type: "emoji" }, max_lines: 1, text: "Bánh mì Sài Gòn", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c18", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "Phở bò", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c19", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🍕", type: "emoji" }, max_lines: 1, text: "Pizza nóng hổi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c20", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🍔", type: "emoji" }, max_lines: 1, text: "Burger phô mai", text_color: "#000000E6", type: "static_content" } }
  ]},
  { section: "🦁 Động Vật", items: [
    { overlay_id: "c21", source: "remote", caption: { background: { colors: ["#FFD3A5", "#FD6585"] }, icon: { data: "🐱", type: "emoji" }, max_lines: 1, text: "Meo meo", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c22", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🐶", type: "emoji" }, max_lines: 1, text: "Gâu gâu", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c23", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🐷", type: "emoji" }, max_lines: 1, text: "Heo hồng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c24", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "🐰", type: "emoji" }, max_lines: 1, text: "Thỏ trắng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c25", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "🐱", type: "emoji" }, max_lines: 1, text: "Cáo đỏ", text_color: "#000000E6", type: "static_content" } }
  ]},
  { section: "🌈 Cảm Xúc", items: [
    { overlay_id: "c26", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "😄", type: "emoji" }, max_lines: 1, text: "Vui vẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c27", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "😢", type: "emoji" }, max_lines: 1, text: "Buồn rười rượi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c28", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "😡", type: "emoji" }, max_lines: 1, text: "Tức giận", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c29", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "😱", type: "emoji" }, max_lines: 1, text: "Sợ hãi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c30", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "Ngại ngùng", text_color: "#000000E6", type: "static_content" } }
  ]},
  { section: "🌍 Du Lịch", items: [
    { overlay_id: "c31", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Biển xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c32", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "⛰️", type: "emoji" }, max_lines: 1, text: "Núi cao", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c33", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🌲", type: "emoji" }, max_lines: 1, text: "Rừng xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c34", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🏜️", type: "emoji" }, max_lines: 1, text: "Sa mạc", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c35", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🏙️", type: "emoji" }, max_lines: 1, text: "Phố thị", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💻 Công Nghệ & Game", items: [
    { overlay_id: "c36", source: "remote", caption: { background: { colors: ["#000000", "#434343"] }, icon: { data: "💻", type: "emoji" }, max_lines: 1, text: "Cày code", text_color: "#39FF14E6", type: "static_content" } },
    { overlay_id: "c37", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "📱", type: "emoji" }, max_lines: 1, text: "Game mobile", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c38", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🖥️", type: "emoji" }, max_lines: 1, text: "PC Master Race", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c39", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🤖", type: "emoji" }, max_lines: 1, text: "AI Bot", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c40", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🥽", type: "emoji" }, max_lines: 1, text: "VR World", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🏋️ Thể Hình", items: [
    { overlay_id: "c41", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "🏋️", type: "emoji" }, max_lines: 1, text: "Đi tập gym", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c42", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "🧘", type: "emoji" }, max_lines: 1, text: "Thiền định", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c43", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🏃", type: "emoji" }, max_lines: 1, text: "Chạy bộ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c44", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🏊", type: "emoji" }, max_lines: 1, text: "Bơi lội", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c45", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🏋️", type: "emoji" }, max_lines: 1, text: "Tạ nặng vcl", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "✨ Thần Tượng", items: [
    { overlay_id: "c46", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🌟", type: "emoji" }, max_lines: 1, text: "Idol của lòng em", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c47", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "💖", type: "emoji" }, max_lines: 1, text: "Mãi yêu anh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c48", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "Visual top 1", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c49", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Main Vocal", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c50", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🕺", type: "emoji" }, max_lines: 1, text: "Main Dancer", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🤡 Meme Vui Nhộn", items: [
    { overlay_id: "c51", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "🤣", type: "emoji" }, max_lines: 1, text: "Cười ẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c52", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "Gét gô", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c53", source: "remote", caption: { background: { colors: ["#673AB7", "#512DA8"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Hề", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c54", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "🐧", type: "emoji" }, max_lines: 1, text: "Cánh cụt", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c55", source: "remote", caption: { background: { colors: ["#FF5722", "#E64A19"] }, icon: { data: "🐸", type: "emoji" }, max_lines: 1, text: "Ếch xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c56", source: "remote", caption: { background: { colors: ["#4CAF50", "#2E7D32"] }, icon: { data: "🦖", type: "emoji" }, max_lines: 1, text: "Khủng long", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c57", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "👽", type: "emoji" }, max_lines: 1, text: "Người ngoài hành tinh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c58", source: "remote", caption: { background: { colors: ["#607D8B", "#455A64"] }, icon: { data: "🤖", type: "emoji" }, max_lines: 1, text: "Robot", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c59", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "Ma lanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c60", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "💩", type: "emoji" }, max_lines: 1, text: "Cục vàng", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🏫 Học Sinh - Sinh Viên", items: [
    { overlay_id: "c61", source: "remote", caption: { background: { colors: ["#2196F3", "#1976D2"] }, icon: { data: "🎒", type: "emoji" }, max_lines: 1, text: "Tới trường", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c62", source: "remote", caption: { background: { colors: ["#F44336", "#D32F2F"] }, icon: { data: "📝", type: "emoji" }, max_lines: 1, text: "Kiểm tra 15p", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c63", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "Mượn vở chép bài", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c64", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "🍳", type: "emoji" }, max_lines: 1, text: "Trốn học đi chơi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c65", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Tốt nghiệp rồi", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💼 Công Sở", items: [
    { overlay_id: "c66", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Sáng uống cf", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c67", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "📉", type: "emoji" }, max_lines: 1, text: "Sếp mắng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c68", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "Lương về", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c69", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "⏰", type: "emoji" }, max_lines: 1, text: "Đúng giờ về", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c70", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "📊", type: "emoji" }, max_lines: 1, text: "Họp team", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🛒 Mua Sắm", items: [
    { overlay_id: "c71", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Sale 50%", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c72", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "👗", type: "emoji" }, max_lines: 1, text: "Thử đồ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c73", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💳", type: "emoji" }, max_lines: 1, text: "Quẹt thẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c74", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🛒", type: "emoji" }, max_lines: 1, text: "Đẩy xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c75", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "📦", type: "emoji" }, max_lines: 1, text: "Bóc hộp", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🌤 Thời Tiết", items: [
    { overlay_id: "c76", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng chói chang", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c77", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Mưa tầm tã", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c78", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "☁️", type: "emoji" }, max_lines: 1, text: "Trời âm u", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c79", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Đêm trăng sáng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c80", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "⛈️", type: "emoji" }, max_lines: 1, text: "Sấm chớp", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🚗 Phương Tiện", items: [
    { overlay_id: "c81", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🚗", type: "emoji" }, max_lines: 1, text: "Lái xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c82", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🏍️", type: "emoji" }, max_lines: 1, text: "Xe máy", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c83", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🚲", type: "emoji" }, max_lines: 1, text: "Đạp xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c84", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🛵", type: "emoji" }, max_lines: 1, text: "Chạy grab", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c85", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "🚌", type: "emoji" }, max_lines: 1, text: "Bắt xe bus", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎁 Quà Tặng", items: [
    { overlay_id: "c86", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Quà sinh nhật", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c87", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🎂", type: "emoji" }, max_lines: 1, text: "Thổi nến", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c88", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎈", type: "emoji" }, max_lines: 1, text: "Bóng bay", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c89", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "💌", type: "emoji" }, max_lines: 1, text: "Thư tình", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c90", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "🌹", type: "emoji" }, max_lines: 1, text: "Tặng hoa", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎵 Âm Nhạc", items: [
    { overlay_id: "c91", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🎧", type: "emoji" }, max_lines: 1, text: "Nghe nhạc", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c92", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🎸", type: "emoji" }, max_lines: 1, text: "Đàn guitar", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c93", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🎹", type: "emoji" }, max_lines: 1, text: "Piano", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c94", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Hát karaoke", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c95", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🥁", type: "emoji" }, max_lines: 1, text: "Chơi trống", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "📸 Nhiếp Ảnh", items: [
    { overlay_id: "c96", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Chụp ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c97", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "📸", type: "emoji" }, max_lines: 1, text: "Sống ảo", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c98", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "📹", type: "emoji" }, max_lines: 1, text: "Quay vlog", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c99", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎞️", type: "emoji" }, max_lines: 1, text: "Phim cũ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c100", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "🖼️", type: "emoji" }, max_lines: 1, text: "Khung hình", text_color: "#FFFFFFE6", type: "static_content" } }
  ]}
];

// GỘP TẤT CẢ LẠI THÀNH MỘT MẢNG DUY NHẤT
const OVERLAY_ITEMS = [
  ...CAPTIONS_1, 
  ...CAPTIONS_2, 
  ...CAPTIONS_3, 
  ...CAPTIONS_4, 
  ...CAPTIONS_5, 
  ...CAPTIONS_6,
  ...MEGA_CAPTIONS
];

// ==================== MAIN LOGIC ====================
const url = $request.url;
const body = safeJson($response.body, null);

if (url.includes("api.revenuecat.com") && body && body.subscriber) {
  body.subscriber.subscriptions = body.subscriber.subscriptions || {};
  body.subscriber.entitlements  = body.subscriber.entitlements  || {};
  body.subscriber.subscriptions["locket_1600_1y"] = fakeSub;
  body.subscriber.entitlements["Gold"] = fakeEnt;
  body.Attention = "iutdyy — Premium unlocked.";
  $done({ body: JSON.stringify(body) });
}
else if (url.includes("firebaseremoteconfig") && body && typeof body === "object") {
  body.entries = body.entries || {};
  const e = body.entries;

  body.Attention = `iutdyy — thành viên từ ${MEMBER_SINCE}.`;
  setStr(e, "settings_instagram_url", "");
  setStr(e, "settings_tiktok_url", "");
  setStr(e, "iutdyy_member_since", MEMBER_SINCE);

  setStr(e, "profile_badge_visible", "true");
  setStr(e, "android_subscribe_gold_button_enabled", "false");
  setJsonString(e, "feature_gates", FEATURE_GATES);
  setJsonString(e, "upsell_features", UPSELL);
  setJsonString(e, "paywall_presentation_config", PAYWALL);
  setJsonString(e, "subscriptions", { "locket_1600_1y": fakeSub });
  setJsonString(e, "entitlements", { "Gold": fakeEnt });

  Object.keys(ADS_OFF).forEach(k => setStr(e, k, ADS_OFF[k]));

  setJsonString(e, "camera", CAMERA);
  setJsonString(e, "camera_roll", CAMERA_ROLL);
  setJsonString(e, "live_photos", LIVE_PHOTOS);
  setJsonString(e, "camera_filter_config", CAMERA_FILTER);
  Object.keys(CAMERA_TOGGLES).forEach(k => setStr(e, k, CAMERA_TOGGLES[k]));

  Object.keys(FRIEND_LIMITS).forEach(k => setStr(e, k, FRIEND_LIMITS[k]));
  Object.keys(MOMENTS_CHAT).forEach(k => setStr(e, k, MOMENTS_CHAT[k]));

  const streak = safeJson(e.streak_config || "{}", {});
  streak.minimum_recovery_count = 0;
  streak.minimum_display_count = 0;
  e.streak_config = JSON.stringify(streak);

  Object.keys(UI_WIDGET).forEach(k => setStr(e, k, UI_WIDGET[k]));
  Object.keys(SYSTEM_CACHE).forEach(k => setStr(e, k, SYSTEM_CACHE[k]));
  Object.keys(OVERLAY).forEach(k => setStr(e, k, OVERLAY[k]));

  // CHÈN TOÀN BỘ CAPTION VÀO LOCKET
  e.overlay_items = JSON.stringify(OVERLAY_ITEMS);

  setJsonString(e, "widget_frame_event", {
    uid: "midautumn_2026", url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png",
    use_local_time_zone: true, placement: "below", start_at: "2020-01-01T00:00:00", end_at: "2099-12-31T23:59:59",
  });

  setJsonString(e, "feature_discovery_popup_config", {
    tag: "LOCKET GOLD", tag_gradient: true, tag_style: "gold_gradient",
    title: "",
    feature_set: [{ title: "Tik Tok iutdyy", body: "Bạn đã lên locket gold của iutdyy:", imageURL: "https://i.ibb.co/LDtpL0r1/1-CF7-E62-D-A3-F2-4-C2-F-80-D2-F847-D10-F808-E.png" }],
    primary_button_title: "done", campaign: "iutdyy_unlock_v2",
    start_at: "2020-01-01T00:00:00", end_at: "2099-12-31T23:59:59", use_local_time_zone: true,
  });

  $done({ body: JSON.stringify(body) });
} else {
  $done({});
}
