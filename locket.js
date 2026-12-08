// ============================================================
// Locket Gold Unlocker — All-in-One
// Gộp toàn bộ Config + Captions (Không cần file phụ)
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

// ==================== OVERLAY ITEMS (FULL) ====================
const OVERLAY_ITEMS = [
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
  },
  {
    section: "🎨 Holiday Caption",
    items: [
      { overlay_id: "caption:halloween_2026", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { data: "🎃", type: "emoji" }, max_lines: 1, text: "Halloween", localized_text: { en: "Halloween", vn: "Halloween" }, text_color: "#FFB182", type: "static_content" } },
      { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Thu", localized_text: { en: "Xin chào Mùa Thu", vn: "Xin chào Mùa Thu" }, text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:christmas_eve_2026", source: "remote", caption: { background: { colors: ["#2FA85F", "#176B3A"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:christmas_day_2026", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:new_years_eve_2026", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#643F00", type: "static_content" } },
      { overlay_id: "caption:new_years_day_2027", source: "remote", caption: { background: { colors: ["#3B00EC", "#823FFF"] }, icon: { data: "💫", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#FFFFFF", type: "static_content" } }
    ]
  },
  {
    section: "🎨 Decorative by Locket",
    items: [
      { overlay_id: "caption:toi_nho_em", source: "remote", caption: { background: { colors: ["#FFFFFF", "#6D9EEB"] }, max_lines: 1, text: "보고 싶어 🥺", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
      { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } },
      { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", text_color: "#FFFFFFDB", type: "static_content" } }
    ]
  },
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
  },
  {
    section: "🎨 Độc lạ đời sống",
    items: [
      { overlay_id: "caption:xin_vinh_biet_cu", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Xin vĩnh biệt cụ", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chay_ngay_di", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🏃💨", type: "emoji" }, max_lines: 1, text: "Chạy ngay đi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:luc_nao_co_tien_thi_moi_di_a", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43", "#2C5364"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Lúc nào có tiền thì mới đi á", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cu_tu_tu_khoai_se_nhu", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🥔", type: "emoji" }, max_lines: 1, text: "Cứ từ từ khoai sẽ nhừ", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:kiem_tra_nhan_pham", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🎲", type: "emoji" }, max_lines: 1, text: "Kiểm tra nhân phẩm", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:doc_so_tai_khoan", source: "remote", caption: { background: { colors: ["#1E90FF", "#00D4FF"] }, icon: { data: "💳", type: "emoji" }, max_lines: 1, text: "đọc số tài khoản", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ai_so_thi_di_ve", source: "remote", caption: { background: { colors: ["#B71C1C", "#FF5722"] }, icon: { data: "🏃", type: "emoji" }, max_lines: 1, text: "ai sợ thì đi về", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:con_cai_nit", source: "remote", caption: { background: { colors: ["#D7CCC8", "#8D6E63"] }, icon: { data: "🧶", type: "emoji" }, max_lines: 1, text: "còn cái nịt", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:canh_bao_co_hat", source: "remote", caption: { background: { colors: ["#9C27B0", "#E91E63"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "cảnh báo có hát", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:than_chua_ma_don", source: "remote", caption: { background: { colors: ["#607D8B", "#37474F"] }, icon: { data: "😔", type: "emoji" }, max_lines: 1, text: "Thân chưa mà dỡn", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ai_muon", source: "remote", caption: { background: { colors: ["#E91E63", "#F44336"] }, icon: { data: "🤔", type: "emoji" }, max_lines: 1, text: "Ai mượn?", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:hay_ra_de_qua_a", source: "remote", caption: { background: { colors: ["#FFF59D", "#80DEEA"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "Hay ra dẻ quá à!", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:giam_suc_manh_con_tuong", source: "remote", caption: { background: { colors: ["#4CAF50", "#00BCD4"] }, icon: { data: "🎮", type: "emoji" }, max_lines: 1, text: "Giảm sức mạnh con tướng", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:mac_co_qua_hai_oi", source: "remote", caption: { background: { colors: ["#FFB74D", "#F8BBD0"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Mắc cỡ quá hai ơi", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:minh_la_lop", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "🛞", type: "emoji" }, max_lines: 1, text: "Mình là lốp", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dep_trai_co_gi_sai", source: "remote", caption: { background: { colors: ["#FF5722", "#FFC107"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Đẹp trai có gì sai", text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:mong_ton_hoa_sen", source: "remote", caption: { background: { colors: ["#D8B4E2", "#F8BBD0"] }, icon: { data: "🪷", type: "emoji" }, max_lines: 1, text: "Mong tôn hoa sen thấy cảnh này", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dam_nhau_khong", source: "remote", caption: { background: { colors: ["#E53935", "#FF7043"] }, icon: { data: "🥊", type: "emoji" }, max_lines: 1, text: "đấm nhau không", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:sieu_cap_ba_khi", source: "remote", caption: { background: { colors: ["#EC407A", "#F44336"] }, icon: { data: "🐉", type: "emoji" }, max_lines: 1, text: "siêu cấp bá khí", text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:doi_roi", source: "remote", caption: { background: { colors: ["#FF5F6D", "#FFC371"] }, icon: { data: "😤", type: "emoji" }, max_lines: 1, text: "Dỗi rồi", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:mo_hon_nhung_tam_hien", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🐤", type: "emoji" }, max_lines: 1, text: "Mỏ hỗn nhưng tâm hiền", text_color: "#FFFFFF", type: "static_content" } }
    ]
  },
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
  },
  {
    section: "🎨 Gen Z Life 🩻",
    items: [
      { overlay_id: "caption:hao_han", source: "remote", caption: { background: { colors: ["#114357", "#F29492"] }, icon: { data: "🗡️", type: "emoji" }, max_lines: 1, text: "Hảo hán", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:cam_lanh", source: "remote", caption: { background: { colors: ["#2193B0", "#6DD5ED"] }, icon: { data: "🤧", type: "emoji" }, max_lines: 1, text: "Cảm lạnh", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:bat_luc", source: "remote", caption: { background: { colors: ["#2C3E50", "#3498DB"] }, icon: { data: "🏳️", type: "emoji" }, max_lines: 1, text: "Bất lực", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:xin_lui_duoc_chua", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "Xin lũi được chưa", text_color: "#000000", type: "static_content" } },
      { overlay_id: "caption:rot_nuoc_mat", source: "remote", caption: { background: { colors: ["#1CB5E0", "#000046"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Rớt nước mắt", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:guc_nga", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "📉", type: "emoji" }, max_lines: 1, text: "Gục ngã", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:tien_dinh", source: "remote", caption: { background: { colors: ["#C33764", "#1D2671"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Tiền đình", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:che_manh", source: "remote", caption: { background: { colors: ["#FF4E50", "#F9D423"] }, icon: { data: "👎", type: "emoji" }, max_lines: 1, text: "Chê mạnh", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:xinh_gai_an_phim_1", source: "remote", caption: { background: { colors: ["#F77062", "#FE5196"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh gái ấn phím 1", text_color: "#FFFFFF", type: "static_content" } },
      { overlay_id: "caption:di_lam_vi_dam_me", source: "remote", caption: { background: { colors: ["#FDC830", "#F37335"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Đi làm vì đam mê", text_color: "#FFFFFF", type: "static_content" } }
    ]
  },
  {
    section: "🎨 Custom (Từ Web)",
    items: [
      { overlay_id: "caption:binh_minh", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "🌅", type: "emoji" }, max_lines: 1, text: "Bình minh rực rỡ", localized_text: { en: "Radiant Dawn", vn: "Bình minh rực rỡ" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:hoang_hon", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🌇", type: "emoji" }, max_lines: 1, text: "Hoàng hôn buông xuống", localized_text: { en: "Sunset Falls", vn: "Hoàng hôn buông xuống" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:dem_khuya", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Đêm khuya tĩnh lặng", localized_text: { en: "Late Night Silence", vn: "Đêm khuya tĩnh lặng" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:buoi_trua", source: "remote", caption: { background: { colors: ["#F2994A", "#F2C94C"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng trưa chói chang", localized_text: { en: "Blazing Noon", vn: "Nắng trưa chói chang" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:do_mua", source: "remote", caption: { background: { colors: ["#4B79A1", "#283E51"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Đổ mưa rồi", localized_text: { en: "It's Raining", vn: "Đổ mưa rồi" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:troi_nang", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌤️", type: "emoji" }, max_lines: 1, text: "Trời đẹp quá đi", localized_text: { en: "Beautiful Sky", vn: "Trời đẹp quá đi" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:gio_lanh", source: "remote", caption: { background: { colors: ["#83A4D4", "#B6FBFF"] }, icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Gió lạnh về rồi", localized_text: { en: "Cold Wind Arrives", vn: "Gió lạnh về rồi" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:vui_ve", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "😄", type: "emoji" }, max_lines: 1, text: "Tâm trạng cực vui", localized_text: { en: "Feeling Great", vn: "Tâm trạng cực vui" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:chill", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🌿", type: "emoji" }, max_lines: 1, text: "Chill thôi, đời còn dài", localized_text: { en: "Just Chilling", vn: "Chill thôi, đời còn dài" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:suy_tu", source: "remote", caption: { background: { colors: ["#8E9EAB", "#EEF2F3"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "Đang suy nghĩ vẩn vơ", localized_text: { en: "Lost in Thought", vn: "Đang suy nghĩ vẩn vơ" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:mong_manh", source: "remote", caption: { background: { colors: ["#BDC3C7", "#2C3E50"] }, icon: { data: "🤍", type: "emoji" }, max_lines: 1, text: "Hôm nay hơi mệt", localized_text: { en: "A Bit Tired Today", vn: "Hôm nay hơi mệt" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:nghe_nhac", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🎧", type: "emoji" }, max_lines: 1, text: "Nhạc hay là đủ", localized_text: { en: "Good Music Is Enough", vn: "Nhạc hay là đủ" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:playlist_moi", source: "remote", caption: { background: { colors: ["#A770EF", "#CF8BF3"] }, icon: { data: "🎵", type: "emoji" }, max_lines: 1, text: "Playlist mới toanh", localized_text: { en: "Fresh New Playlist", vn: "Playlist mới toanh" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:song_chill_khong_drama", source: "remote", caption: { background: { colors: ["#43CBFF", "#9708CC"] }, icon: { data: "✌️", type: "emoji" }, max_lines: 1, text: "Sống chill không drama", localized_text: { en: "Living Chill, No Drama", vn: "Sống chill không drama" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:chac_la_mot_vong_lap", source: "remote", caption: { background: { colors: ["#1CD8D2", "#93EDC7"] }, icon: { data: "🔁", type: "emoji" }, max_lines: 1, text: "Chắc là một vòng lặp", localized_text: { en: "Must Be A Loop", vn: "Chắc là một vòng lặp" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:that_ra_khong_sao_dau", source: "remote", caption: { background: { colors: ["#D9A7C7", "#FFFCDC"] }, icon: { data: "🤷", type: "emoji" }, max_lines: 1, text: "Thật ra không sao đâu", localized_text: { en: "It's Actually Fine", vn: "Thật ra không sao đâu" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:co_gang_hom_nay_cung_la_thanh_cong", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🌱", type: "emoji" }, max_lines: 1, text: "Cố gắng hôm nay cũng là thành công", localized_text: { en: "Trying Today Is Already a Win", vn: "Cố gắng hôm nay cũng là thành công" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:mood_hom_nay_la_bep_bep", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FAD0C4"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "Mood hôm nay là bẹp bẹp", localized_text: { en: "Today's Mood: Melting", vn: "Mood hôm nay là bẹp bẹp" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:tinh_yeu_hay_la_cf", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Tình yêu hay chỉ là cà phê đắng", localized_text: { en: "Love Or Just Bitter Coffee", vn: "Tình yêu hay chỉ là cà phê đắng" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:do_tuoi_nay_can_nhieu_tien_hon_la_nguoi_yeu", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Tuổi này cần tiền hơn cần người yêu", localized_text: { en: "This Age Needs Money More Than Love", vn: "Tuổi này cần tiền hơn cần người yêu" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:ngau_nhien_thoi_khong_co_kich_ban", source: "remote", caption: { background: { colors: ["#E55D87", "#5FC3E4"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "Ngẫu nhiên thôi, không có kịch bản", localized_text: { en: "Just Random, No Script", vn: "Ngẫu nhiên thôi, không có kịch bản" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:song_cham_lai_mot_chut", source: "remote", caption: { background: { colors: ["#B2FEFA", "#0ED2F7"] }, icon: { data: "🐢", type: "emoji" }, max_lines: 1, text: "Sống chậm lại một chút", localized_text: { en: "Slow Down A Little", vn: "Sống chậm lại một chút" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:khong_can_ai_hieu_chi_can_minh_vui", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🎧", type: "emoji" }, max_lines: 1, text: "Không cần ai hiểu, chỉ cần mình vui", localized_text: { en: "Don't Need Understanding, Just Need Happiness", vn: "Không cần ai hiểu, chỉ cần mình vui" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:that_bai_la_me_thanh_cong_nhung_me_hoi_lau", source: "remote", caption: { background: { colors: ["#F09819", "#EDDE5D"] }, icon: { data: "😅", type: "emoji" }, max_lines: 1, text: "Thất bại là mẹ thành công, nhưng mẹ hơi lâu", localized_text: { en: "Failure Is The Mother Of Success, Just Slow", vn: "Thất bại là mẹ thành công, nhưng mẹ hơi lâu" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:nhan_sinh_nhu_mot_cuon_phim_lag", source: "remote", caption: { background: { colors: ["#636FA4", "#E8CBC0"] }, icon: { data: "🎞️", type: "emoji" }, max_lines: 1, text: "Nhân sinh như một cuốn phim lag", localized_text: { en: "Life Like A Laggy Movie", vn: "Nhân sinh như một cuốn phim lag" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:do_tuoi_an_ngon_ngu_ngon_la_hanh_phuc", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "Tuổi này ăn ngon ngủ ngon là hạnh phúc", localized_text: { en: "Eating Well, Sleeping Well Is Happiness", vn: "Tuổi này ăn ngon ngủ ngon là hạnh phúc" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:lon_len_roi_moi_biet_im_lang_cung_la_mot_cau_tra_loi", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🤐", type: "emoji" }, max_lines: 1, text: "Lớn rồi mới biết im lặng cũng là một câu trả lời", localized_text: { en: "Grown Up, Silence Is Also An Answer", vn: "Lớn rồi mới biết im lặng cũng là một câu trả lời" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:crush_khong_biet_minh_ton_tai", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "👀", type: "emoji" }, max_lines: 1, text: "Crush không biết mình tồn tại", localized_text: { en: "Crush Doesn't Know I Exist", vn: "Crush không biết mình tồn tại" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:yeu_xa_la_mot_mon_the_thao_mao_hiem", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Yêu xa là một môn thể thao mạo hiểm", localized_text: { en: "Long Distance Love Is An Extreme Sport", vn: "Yêu xa là một môn thể thao mạo hiểm" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:doc_than_vui_tinh", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🎈", type: "emoji" }, max_lines: 1, text: "Độc thân nhưng vui tính", localized_text: { en: "Single But Fun", vn: "Độc thân nhưng vui tính" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:thuong_thi_thuong_nhung_khong_noi", source: "remote", caption: { background: { colors: ["#E55D87", "#5FC3E4"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "Thương thì thương nhưng không nói", localized_text: { en: "I Care, Just Don't Say It", vn: "Thương thì thương nhưng không nói" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:on_thi_nhu_dang_lam_phim_kinh_di", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "Ôn thi như đang làm phim kinh dị", localized_text: { en: "Studying Like A Horror Movie", vn: "Ôn thi như đang làm phim kinh dị" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:deadline_la_dong_luc_duy_nhat", source: "remote", caption: { background: { colors: ["#F2994A", "#F2C94C"] }, icon: { data: "⏰", type: "emoji" }, max_lines: 1, text: "Deadline là động lực duy nhất", localized_text: { en: "Deadline Is The Only Motivation", vn: "Deadline là động lực duy nhất" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:hom_nay_hoc_mai_mot_no_luc", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "✏️", type: "emoji" }, max_lines: 1, text: "Hôm nay học, mai lại một nỗ lực", localized_text: { en: "Study Today, Try Again Tomorrow", vn: "Hôm nay học, mai lại một nỗ lực" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:di_lam_de_co_tien_mua_do_an_vat", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "💼", type: "emoji" }, max_lines: 1, text: "Đi làm để có tiền mua đồ ăn vặt", localized_text: { en: "Working Just For Snack Money", vn: "Đi làm để có tiền mua đồ ăn vặt" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:sep_khong_hieu_nhan_vien_khong_noi", source: "remote", caption: { background: { colors: ["#636FA4", "#E8CBC0"] }, icon: { data: "🙃", type: "emoji" }, max_lines: 1, text: "Sếp không hiểu, nhân viên không nói", localized_text: { en: "Boss Doesn't Get It, Staff Stays Quiet", vn: "Sếp không hiểu, nhân viên không nói" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:cuoi_tuan_la_liti_mon_qua_cua_cuoc_doi", source: "remote", caption: { background: { colors: ["#43CBFF", "#9708CC"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Cuối tuần là món quà nhỏ của cuộc đời", localized_text: { en: "Weekend Is Life's Little Gift", vn: "Cuối tuần là món quà nhỏ của cuộc đời" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ban_than_la_nguoi_biet_het_phot_van_thuong", source: "remote", caption: { background: { colors: ["#D9A7C7", "#FFFCDC"] }, icon: { data: "🤝", type: "emoji" }, max_lines: 1, text: "Bạn thân là người biết hết phốt vẫn thương", localized_text: { en: "Best Friends Know Everything, Love Anyway", vn: "Bạn thân là người biết hết phốt vẫn thương" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:mot_nhom_ban_dien_bang_mot_anh_mat", source: "remote", caption: { background: { colors: ["#1CD8D2", "#93EDC7"] }, icon: { data: "👯", type: "emoji" }, max_lines: 1, text: "Một nhóm bạn, hiểu nhau bằng một ánh mắt", localized_text: { en: "A Group Of Friends, Understood By One Look", vn: "Một nhóm bạn, hiểu nhau bằng một ánh mắt" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:truong_thanh_la_tu_minh_vui_mot_minh", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Trưởng thành là tự mình vui một mình", localized_text: { en: "Growing Up Is Being Happy Alone", vn: "Trưởng thành là tự mình vui một mình" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:co_nhung_ngay_chi_can_binh_yen_la_du", source: "remote", caption: { background: { colors: ["#B2FEFA", "#0ED2F7"] }, icon: { data: "🕊️", type: "emoji" }, max_lines: 1, text: "Có những ngày chỉ cần bình yên là đủ", localized_text: { en: "Some Days Just Need Peace", vn: "Có những ngày chỉ cần bình yên là đủ" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:khong_ai_hoan_hao_nhung_co_the_co_gang", source: "remote", caption: { background: { colors: ["#F09819", "#EDDE5D"] }, icon: { data: "🌟", type: "emoji" }, max_lines: 1, text: "Không ai hoàn hảo nhưng có thể cố gắng", localized_text: { en: "No One's Perfect, But You Can Try", vn: "Không ai hoàn hảo nhưng có thể cố gắng" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:song_cho_hien_tai_dung_lo_tuong_lai", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🍀", type: "emoji" }, max_lines: 1, text: "Sống cho hiện tại, đừng lo tương lai", localized_text: { en: "Live For Now, Don't Worry About Tomorrow", vn: "Sống cho hiện tại, đừng lo tương lai" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:an_la_hanh_phuc_beo_la_so_phan", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🍕", type: "emoji" }, max_lines: 1, text: "Ăn là hạnh phúc, béo là số phận", localized_text: { en: "Eating Is Happiness, Weight Is Fate", vn: "Ăn là hạnh phúc, béo là số phận" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ngu_la_mon_the_thao_toi_gioi_nhat", source: "remote", caption: { background: { colors: ["#8E9EAB", "#EEF2F3"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "Ngủ là môn thể thao tôi giỏi nhất", localized_text: { en: "Sleeping Is My Best Sport", vn: "Ngủ là môn thể thao tôi giỏi nhất" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:tien_khong_mua_duoc_hanh_phuc_nhung_mua_duoc_tra_sua", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "Tiền không mua được hạnh phúc nhưng mua được trà sữa", localized_text: { en: "Money Can't Buy Happiness But Can Buy Milk Tea", vn: "Tiền không mua được hạnh phúc nhưng mua được trà sữa" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:gay_la_mot_loai_tai_nang", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Gầy là một loại tài năng", localized_text: { en: "Being Skinny Is A Talent", vn: "Gầy là một loại tài năng" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:cyberpunk_mode_bat_roi", source: "remote", caption: { background: { colors: ["#0F2027", "#2C5364"] }, icon: { data: "⚡", type: "emoji" }, max_lines: 1, text: "Cyberpunk mode bật rồi", localized_text: { en: "Cyberpunk Mode: ON", vn: "Cyberpunk mode bật rồi" }, text_color: "#00FFE1E6", type: "static_content" } },
      { overlay_id: "caption:he_thong_da_bi_chiem", source: "remote", caption: { background: { colors: ["#000000", "#0F3D0F"] }, icon: { data: "💻", type: "emoji" }, max_lines: 1, text: "Hệ thống đã bị chiếm", localized_text: { en: "System Compromised", vn: "Hệ thống đã bị chiếm" }, text_color: "#39FF14E6", type: "static_content" } },
      { overlay_id: "caption:chay_hon_ca_crush_cu", source: "remote", caption: { background: { colors: ["#8E0E00", "#1F1C18"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Cháy hơn cả crush cũ", localized_text: { en: "Hotter Than My Ex-Crush", vn: "Cháy hơn cả crush cũ" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:bien_dem_phat_sang", source: "remote", caption: { background: { colors: ["#004e92", "#000428"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Biển đêm phát sáng nè", localized_text: { en: "Glowing Night Sea", vn: "Biển đêm phát sáng nè" }, text_color: "#AEEFFFE6", type: "static_content" } },
      { overlay_id: "caption:danh_set_trung_tim_cau", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "⛈️", type: "emoji" }, max_lines: 1, text: "Đánh sét trúng tim cậu", localized_text: { en: "Struck By Lightning, Hit Your Heart", vn: "Đánh sét trúng tim cậu" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:bui_vang_hoang_gia_vip", source: "remote", caption: { background: { colors: ["#BF953F", "#FCF6BA"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "Bụi vàng hoàng gia VIP", localized_text: { en: "Royal Golden Dust VIP", vn: "Bụi vàng hoàng gia VIP" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:troi_tro_lanh_roi_do_nha", source: "remote", caption: { background: { colors: ["#2980B9", "#6DD5FA"] }, icon: { data: "❄️", type: "emoji" }, max_lines: 1, text: "Trời trở lạnh rồi đó nha", localized_text: { en: "Weather's Turning Cold", vn: "Trời trở lạnh rồi đó nha" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:mua_nay_chi_muon_nam", source: "remote", caption: { background: { colors: ["#283E51", "#4B79A1"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Mưa này chỉ muốn nằm", localized_text: { en: "This Rain Just Wants To Nap", vn: "Mưa này chỉ muốn nằm" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:diu_dang_nhu_hoa_anh_dao", source: "remote", caption: { background: { colors: ["#FFC3A0", "#FFAFBD"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Dịu dàng như hoa anh đào", localized_text: { en: "Gentle As Cherry Blossoms", vn: "Dịu dàng như hoa anh đào" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:thong_bao_crush_xuat_hien", source: "remote", caption: { background: { colors: ["#C9184A", "#FF758F"] }, icon: { data: "💌", type: "emoji" }, max_lines: 1, text: "Thông báo: crush xuất hiện", localized_text: { en: "Alert: Crush Spotted", vn: "Thông báo: crush xuất hiện" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:radar_phat_hien_nguy_hiem", source: "remote", caption: { background: { colors: ["#1D2B64", "#F8CDDA"] }, icon: { data: "📡", type: "emoji" }, max_lines: 1, text: "Radar phát hiện nguy hiểm", localized_text: { en: "Radar: Danger Detected", vn: "Radar phát hiện nguy hiểm" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:than_thai_khong_can_co_gang", source: "remote", caption: { background: { colors: ["#7F00FF", "#E100FF"] }, icon: { data: "✨", type: "emoji" }, max_lines: 1, text: "Thần thái không cần cố gắng", localized_text: { en: "Effortless Aura", vn: "Thần thái không cần cố gắng" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:canh_bao_do_ngau_vuot_muc", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "Cảnh báo: độ ngầu vượt mức", localized_text: { en: "Warning: Coolness Overload", vn: "Cảnh báo: độ ngầu vượt mức" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:nang_luong_mat_troi_sac_net", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Năng lượng mặt trời sạc nét", localized_text: { en: "Solar Energy Fully Charged", vn: "Năng lượng mặt trời sạc nét" }, text_color: "#000000E6", type: "static_content" } },
      { overlay_id: "caption:song_gio_cuoc_doi_van_cuoi", source: "remote", caption: { background: { colors: ["#485563", "#29323C"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Sóng gió cuộc đời vẫn cười", localized_text: { en: "Through Every Storm, Still Smiling", vn: "Sóng gió cuộc đời vẫn cười" }, text_color: "#FFFFFFE6", type: "static_content" } },
      { overlay_id: "caption:ngoi_sao_nho_giua_bau_troi_lon", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "⭐", type: "emoji" }, max_lines: 1, text: "Ngôi sao nhỏ giữa bầu trời lớn", localized_text: { en: "A Small Star In A Big Sky", vn: "Ngôi sao nhỏ giữa bầu trời lớn" }, text_color: "#FFFFFFE6", type: "static_content" } }
    ]
  }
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

  // CHÈN TOÀN BỘ CAPTION VÀO ĐÂY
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
