// ============================================================
// Locket Gold Unlocker — FINAL (Exactly 200 Captions)
// Đã gộp toàn bộ code + đúng 200 Caption (Không thừa không thiếu)
// ============================================================

const MEMBER_SINCE = "28/02/2026";
function safeJson(s, fb) { try { return JSON.parse(s); } catch { return fb; } }
function deepMerge(base, patch) { for (const k of Object.keys(patch)) { const v = patch[k]; if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) { deepMerge(base[k], v); } else { base[k] = v; } } return base; }
function setJsonString(e, k, patch) { e[k] = JSON.stringify(deepMerge(safeJson(e[k] || "{}", {}), patch)); }
function setStr(e, k, v) { e[k] = String(v); }

const fakeSub = { auto_resume_date: null, display_name: "locket_1600_1y", is_sandbox: true, ownership_type: "PURCHASED", billing_issues_detected_at: null, management_url: "https://apps.apple.com/account/subscriptions", period_type: "normal", price: { amount: 399000.0, currency: "VND" }, expires_date: "9999-12-31T23:59:59Z", grace_period_expires_date: null, refunded_at: null, unsubscribe_detected_at: null, original_purchase_date: "2026-02-28T00:00:00Z", purchase_date: "2026-02-28T00:00:00Z", store: "app_store", store_transaction_id: "2000001108724193" };
const fakeEnt = { grace_period_expires_date: null, purchase_date: "2026-02-28T00:00:00Z", product_identifier: "locket_1600_1y", expires_date: "9999-12-31T23:59:59Z" };

const FEATURE_GATES = { app_icon_picker: "enabled", camera_roll: "enabled", camera_theme: "enabled", locket_views: "enabled", long_captions: "enabled", longer_video: "enabled", unlimited_friends: "enabled", priority_support: "enabled", profile_badge: "enabled", remove_ads: "enabled", video: "enabled", custom_widget_frames: "enabled", streak_recovery: "enabled" };
const UPSELL = { app_icon_picker: true, camera_roll: true, camera_theme: true, locket_views: true, remove_ads: true, custom_widget_frames: true };
const PAYWALL = { uid: "paywall_iutdyy", onboarding: false, after_sent_moment: false, on_foreground: false };
const ADS_OFF = { history_ads_mode: "off", history_ads_prefetch_count: "0", history_ads_prefetch_immediate: "false", history_ads_prefetch_reroute: "false", history_ads_dynamic_insertion: "false", history_ads_refresh_prefetch_on_foreground: "false", history_ads_floor_price: "0", history_ads_floor_price_att: "0", history_ad_log_displayed_on_background: "false", history_ads_debug_menu: "false", sentry_sample_rate: "0", sentry_network_tracing: "false", sentry_performance_tracking: "false", sentry_trace_sample_rate: "0", sentry_profiles_sample_rate: "0" };
const CAMERA = { gold_max_duration: 45.0, goldMaxDuration: 45.0, max_duration: 45.0, maxDuration: 45.0, ultra_wide: true, ultraWide: true, volume_button: true, volumeButton: true, flash_button: true, telephoto: true, srgb: true, lanczos: true, quality_mbps: 0.6, qualityMbps: 0.6 };
const CAMERA_ROLL = { gold_max_duration: 45.0, goldMaxDuration: 45.0, video_max_duration: 45.0, videoMaxDuration: 45.0, max_duration: 45.0, maxDuration: 45.0, trim_max_duration: 45.0, trimMaxDuration: 45.0, camera_roll_max_duration: 45.0, quality_mbps: 0.6, qualityMbps: 0.6, flash_button: true };
const LIVE_PHOTOS = { capture: true, viewing: true, catch_up: true, widget_looping_mode: "never" };
const CAMERA_FILTER = { allows_custom_filters: true, show_filter_button: true, sheet_enabled: true, open_sheet_immediately: true, sheet_filters: [{ title: { en: "Goofy" }, filter_ids: ["okay_wig","influencer","looks_maxxing","toothless","bye_brows"] }, { title: { en: "Looks" }, filter_ids: ["bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","bye_brows"] }, { title: { en: "Celebrate" }, filter_ids: ["slimed","princess","disco_lights","cash_money","happy_birthday"] }, { title: { en: "Cute" }, filter_ids: ["cutesy","sticker_face","flower_crown","love_bug"] }, { title: { en: "Costumes" }, filter_ids: ["wedding","cowboy_cowgirl","giraffe","clown"] }, { title: { en: "Holidays" }, filter_ids: ["easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"] }], picker_filters: ["okay_wig","influencer","looks_maxxing","toothless","bye_brows","bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","slimed","princess","disco_lights","cash_money","happy_birthday","cutesy","sticker_face","flower_crown","love_bug","wedding","cowboy_cowgirl","giraffe","clown","easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"] };
const CAMERA_TOGGLES = { camera_roll_preview_enabled: "true", camera_roll_video_enabled: "true", camera_roll_video_upload_enabled: "true", internal_camera_roll_video_upload_enabled: "true", longer_camera_roll_videos_enabled: "true", video_sound_enabled: "true", microphone_enabled: "true", camera_microphone_enabled: "true", audio_session_deactivation_enabled: "true", zoom_enabled: "true", upload_main: "false", upload_main_image_quality: "0.6", upload_main_image_size: "1440", upload_thumbnail_image_quality: "0.8", upload_thumbnail_image_size: "1020" };
const FRIEND_LIMITS = { max_friends_count: "999999", friend_limit_mode: "0", soft_friend_limit_threshold_count: "999999", show_friend_limit_on_cam: "false", signup_max_friends_count: "999999", celebrity_inbox_limit: "999999", friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }), friends_sheet_locket_count_config: JSON.stringify({ items: [{ threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 100, emoji: "💛" }, { threshold: 1000, emoji: "🌟🌟" }] }), friend_locket_count_config: JSON.stringify({ items: [{ threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 100, emoji: "💛" }, { threshold: 1000, emoji: "✨💗✨" }] }), new_friends_monitoring_enabled: "true", improved_friend_suggestions: "true", show_friend_suggestions_by_default: "true", emoji_friend_suggestions: "true", prompt_contact_permissions_on_search: "true", populate_phone_numbers_from_suggest_friends: "true", hide_friends_enabled: "true", hide_invite_links: "false", hide_skip_contacts: "true", show_all_contacts: "true", show_invite_suggestions: "true", show_no_friends_bottom_sheet: "false", signup_allow_skip_add_friends: "true" };
const MOMENTS_CHAT = { moment_views_enabled: "true", moment_views_v2: "true", record_moment_views: "true", notify_moment_views: "true", get_moment_views_as_cloud_function: "true", moment_reactions_v2: "true", chat_reactions_enabled: "true", conversation_reactions: "true", typing_indicators_enabled: "true", unsend_message_enabled: "true", reply_prototype_enabled: "true", messages_integration: "true", conversations_enabled: "true", fetch_moments_in_conversation: "true", hide_chat_button: "false", groups_enabled: "true", send_to_self_only_mode: "always_enabled", time_travel_rewind_v2_enabled: "true", calendar_delete_moment_enabled: "true", calendar_rewind_enabled: "false", locket_yearbook_story_sharing_encouraged: "true", rollcall_enabled: "true", rollcall_comment_actions: "true", rollcall_profile_button: "true", rollcall_prompt_export_after_share: "true", rollcall_confirm_skip_tagging: "false", rollcall_tap_to_tag_enabled: "false" };
const UI_WIDGET = { widget_frame_event_max_images: "5", android_widget_frame_event_enabled: "true", widget_badge_enabled: "true", widget_badge_v2: "true", widget_stale_state_enabled: "false", widget_last_sent_indicator: "false", widget_sync_token_reload_mode: "clearTokenNever", live_activity_onboarding: "true", live_activity_onboarding_variant: "friending", register_live_activity_push_to_start_token: "true", live_activity_remove_stale_start_token: "true", notification_preferences_live_activities: "true", notification_preferences: "true", notification_reply_body_visible: "true", prompt_notification_permissions_after_friending: "true", activity_bar_enabled: "true", journal_activity_bar_enabled: "true", qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }), custom_profile_pics: "true", profile_menu_v2_enabled: "true" };
const SYSTEM_CACHE = { cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }), cdn_domain_replacements_video: "true", storage_bucket: "gs://locket-img", storage_bucket_video: "gs://locket-video", image_cache_max_age_sec: "157680000", image_cache_max_size: "400000000", history_cache_age_days: "1000", user_cache_max_age_sec: "691200", friends_cache_max_age_sec: "2592000", image_fetch_cache: "true", image_cache_use_shared: "true", use_doc_dir_for_image_cache: "true", efficient_history_cache_invalidation: "true", timestamp_based_history_fetches: "true", get_latest_moment_v2: "true", fetch_users_from_cloud_function: "true", refresh_interval: "60", firestore_refresh_v2: "true", firestore_refresh_v3: "true", keychain_access_retries: "true", blocked_users_cached_sync_enabled: "true", beta_features_enabled: "true", join_testflight_enabled: "true", safety_center: "true", help_center: "true", support_v2: "true", privacy_choices_setting: "true", request_att_permission: "true", invite_link_preview_variant: "4", share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }), share_history_prompt_enabled: "false", use_thumbnails_for_sharing: "true", use_thumbnails_in_timeline: "true", persist_onboarding_step: "true", onboarding_contact_permission_step: "true" };
const OVERLAY = { overlay_navigator_enabled: "true", overlays_v2_config: JSON.stringify({ suggestions_enabled: true }), captions_enabled: "true", music_caption_enabled: "true", music_caption_song_preview_enabled: "true", link_caption_link_enabled: "true", overlay_dynamic_captions: JSON.stringify(["standard","poll","color_palette","review","music","location","weather","time","streak","star_sign","party_time","locket_count","good_morning","goodnight","ootd","miss_you","custom","phunu_2010","halloween_2026"]) };

// ==================== 200 CAPTIONS ====================
const OVERLAY_ITEMS = [
  { section: "🎨 iutdyy & General", items: [
    { overlay_id: "c1", source: "remote", caption: { background: { colors: ["#B8E7FF", "#A8F5D0"] }, icon: { data: "📅", type: "emoji" }, max_lines: 1, text: `Thành viên từ ${MEMBER_SINCE}`, text_color: "#183153", type: "static_content" } },
    { overlay_id: "c2", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", text_color: "#FFFFFFE5", type: "static_content" } },
    { overlay_id: "c3", source: "local", caption: { type: "standard" } }, { overlay_id: "c4", source: "local", caption: { type: "review" } },
    { overlay_id: "c5", source: "local", caption: { type: "music" } }, { overlay_id: "c6", source: "local", caption: { type: "location" } },
    { overlay_id: "c7", source: "local", caption: { type: "weather" } }, { overlay_id: "c8", source: "local", caption: { type: "time" } },
    { overlay_id: "c9", source: "local", caption: { type: "poll" } }, { overlay_id: "c10", source: "local", caption: { type: "locket_count" } }
  ]},
  { section: "💕 Tình Yêu & Cơm Chó", items: [
    { overlay_id: "c11", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
    { overlay_id: "c12", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
    { overlay_id: "c13", source: "remote", caption: { background: { colors: ["#F3AFC7", "#F8D0D8"] }, icon: { data: "😘", type: "emoji" }, max_lines: 1, text: "cho hun miếng coi", text_color: "#754252", type: "static_content" } },
    { overlay_id: "c14", source: "remote", caption: { background: { colors: ["#CDB4DB", "#E2CFEA"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "crush nhìn em một cái là xong", text_color: "#593B68", type: "static_content" } },
    { overlay_id: "c15", source: "remote", caption: { background: { colors: ["#B7E4C7", "#D8F3DC"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "yêu em là nhiệm vụ cả đời", text_color: "#24563A", type: "static_content" } },
    { overlay_id: "c16", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng đã có mũ, em đã có anh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c17", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Em là cả vũ trụ của anh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c18", source: "remote", caption: { background: { colors: ["#fc4a1a", "#f7b733"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Đốt cháy trái tim em", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c19", source: "remote", caption: { background: { colors: ["#E55D87", "#5FC3E4"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "Thương thì thương nhưng không nói", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c20", source: "remote", caption: { background: { colors: ["#FBD3E9", "#BB377D"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "lại phải lọ", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🔥 Trend TikTok", items: [
    { overlay_id: "c21", source: "remote", caption: { background: { colors: ["#546E7A", "#263238"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Hồi chiều trời mưa...", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c22", source: "remote", caption: { background: { colors: ["#0F0C29", "#302B63"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "Có tiền làm phiền thiên hạ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c23", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "rồi lét luôn", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c24", source: "remote", caption: { background: { colors: ["#FF6EC7", "#7873F5"] }, icon: { data: "🌈", type: "emoji" }, max_lines: 1, text: "rồi gay luôn", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c25", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "Có biến có biến", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c26", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Hóng drama", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c27", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười vcl m oi", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c28", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🥬", type: "emoji" }, max_lines: 1, text: "oách xà lách", text_color: "#FFFFFF", type: "static_content" } },
    { overlay_id: "c29", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "📞", type: "emoji" }, max_lines: 1, text: "Ủa alo", text_color: "#FFFFFF", type: "static_content" } },
    { overlay_id: "c30", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh đẹp tuyệt vời", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎮 Gaming VIP", items: [
    { overlay_id: "c31", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "Carry không mấy ní", text_color: "#00FF00E6", type: "static_content" } },
    { overlay_id: "c32", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🥇", type: "emoji" }, max_lines: 1, text: "Top 1 Server", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c33", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "💪", type: "emoji" }, max_lines: 1, text: "Gánh Team", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c34", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "Đang AFK", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c35", source: "remote", caption: { background: { colors: ["#C0C0C0", "#808080"] }, icon: { data: "🛡️", type: "emoji" }, max_lines: 1, text: "Rank Bạc", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c36", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "📈", type: "emoji" }, max_lines: 1, text: "Cày rank", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c37", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🎮", type: "emoji" }, max_lines: 1, text: "Bỏ đồ game rồi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c38", source: "remote", caption: { background: { colors: ["#9C27B0", "#673AB7"] }, icon: { data: "❓", type: "emoji" }, max_lines: 1, text: "Game gì vậy?", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c39", source: "remote", caption: { background: { colors: ["#FF5722", "#E64A19"] }, icon: { data: "⚡", type: "emoji" }, max_lines: 1, text: "Đủ bá khí chưa", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c40", source: "remote", caption: { background: { colors: ["#455A64", "#263238"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Tuyệt đối điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "☕ Đời Sống & Chill", items: [
    { overlay_id: "c41", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💸", type: "emoji" }, max_lines: 1, text: "Hết tiền rồi", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c42", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "💼", type: "emoji" }, max_lines: 1, text: "Đi làm vì đam mê", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c43", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "Muốn ngủ quá", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c44", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "Ăn gì chưa?", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c45", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "Toang thật rồi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c46", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười xỉu", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c47", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Một chút bình yên", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c48", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Nghe sóng biển nhé", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c49", source: "remote", caption: { background: { colors: ["#D9A7C7", "#FFFCDC"] }, icon: { data: "🤷", type: "emoji" }, max_lines: 1, text: "Thật ra không sao đâu", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c50", source: "remote", caption: { background: { colors: ["#636363", "#A2AB58"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Không cảm xúc", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "✨ Thời Trang & Check-in", items: [
    { overlay_id: "c51", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "👗", type: "emoji" }, max_lines: 1, text: "OOTD hôm nay", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c52", source: "remote", caption: { background: { colors: ["#2196F3", "#1976D2"] }, icon: { data: "📍", type: "emoji" }, max_lines: 1, text: "Đã check-in", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c53", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Đi chơi xa", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c54", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Đi cafe chill", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c55", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Hôm nay hơi hot", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c56", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "📸", type: "emoji" }, max_lines: 1, text: "Chụp tấm hình", text_color: "#000000E6", type: "static_content" } }
  ]},
  { section: "🎧 K-Pop & Thể Thao", items: [
    { overlay_id: "c57", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "💜", type: "emoji" }, max_lines: 1, text: "Borahae 💜", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c58", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Bias của lòng em", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c59", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🎸", type: "emoji" }, max_lines: 1, text: "Rock never dies", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c60", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🎵", type: "emoji" }, max_lines: 1, text: "Just vibing", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c61", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "⚽", type: "emoji" }, max_lines: 1, text: "Trái bóng tròn", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c62", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🏀", type: "emoji" }, max_lines: 1, text: "Slam Dunk", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c63", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🏆", type: "emoji" }, max_lines: 1, text: "Vô địch Esport", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "📚 Học Đường & Đêm Muộn", items: [
    { overlay_id: "c64", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "📖", type: "emoji" }, max_lines: 1, text: "Sách vở ngập đầu", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c65", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🔥", type: "emoji" }, max_lines: 1, text: "Deadline dí tụt quần", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c66", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "Qua môn rồi!", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c67", source: "remote", caption: { background: { colors: ["#8E0E00", "#1F1C18"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "Rớt môn rồi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c68", source: "remote", caption: { background: { colors: ["#0F2027", "#203A43"] }, icon: { data: "🌃", type: "emoji" }, max_lines: 1, text: "Thành phố về đêm", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c69", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🌌", type: "emoji" }, max_lines: 1, text: "Mất ngủ rồi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c70", source: "remote", caption: { background: { colors: ["#2C3E50", "#3498DB"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Mưa đêm tâm trạng", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💔 Drama & Anime", items: [
    { overlay_id: "c71", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🥀", type: "emoji" }, max_lines: 1, text: "Tình yêu tan vỡ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c72", source: "remote", caption: { background: { colors: ["#C9184A", "#FF4D6D"] }, icon: { data: "💔", type: "emoji" }, max_lines: 1, text: "Người thay lòng đổi dạ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c73", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🌪️", type: "emoji" }, max_lines: 1, text: "Sóng gió tình trường", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c74", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🖤", type: "emoji" }, max_lines: 1, text: "Trái tim băng giá", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c75", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Senpai chú ý em", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c76", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "⚔️", type: "emoji" }, max_lines: 1, text: "Sức mạnh tình bạn", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c77", source: "remote", caption: { background: { colors: ["#000000", "#434343"] }, icon: { data: "🌑", type: "emoji" }, max_lines: 1, text: "Bóng tối bao trùm", text_color: "#FF0000E6", type: "static_content" } }
  ]},
  { section: "🖕 Chửi Khéo & Độc Lạ", items: [
    { overlay_id: "c78", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Hề hước thực sự", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c79", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🗿", type: "emoji" }, max_lines: 1, text: "Chịu đựng là đức tính", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c80", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🖕", type: "emoji" }, max_lines: 1, text: "Mày nói cái gì cơ?", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c81", source: "remote", caption: { background: { colors: ["#FF416C", "#FF4B2B"] }, icon: { data: "💩", type: "emoji" }, max_lines: 1, text: "Đồ rác rưởi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c82", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🤫", type: "emoji" }, max_lines: 1, text: "Câm mồm lại", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🍕 Ẩm Thực", items: [
    { overlay_id: "c83", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "Trà sữa muôn năm", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c84", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🥖", type: "emoji" }, max_lines: 1, text: "Bánh mì Sài Gòn", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c85", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🍜", type: "emoji" }, max_lines: 1, text: "Phở bò", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c86", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "🍕", type: "emoji" }, max_lines: 1, text: "Pizza nóng hổi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c87", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🍔", type: "emoji" }, max_lines: 1, text: "Burger phô mai", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c88", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🍗", type: "emoji" }, max_lines: 1, text: "Gà rán giòn", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c89", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🍣", type: "emoji" }, max_lines: 1, text: "Sushi tươi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c90", source: "remote", caption: { background: { colors: ["#A8E063", "#56AB2F"] }, icon: { data: "🍦", type: "emoji" }, max_lines: 1, text: "Kem mát lạnh", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🦁 Động Vật", items: [
    { overlay_id: "c91", source: "remote", caption: { background: { colors: ["#FFD3A5", "#FD6585"] }, icon: { data: "🐱", type: "emoji" }, max_lines: 1, text: "Meo meo", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c92", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🐶", type: "emoji" }, max_lines: 1, text: "Gâu gâu", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c93", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🐷", type: "emoji" }, max_lines: 1, text: "Heo hồng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c94", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "🐰", type: "emoji" }, max_lines: 1, text: "Thỏ trắng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c95", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "🐱", type: "emoji" }, max_lines: 1, text: "Cáo đỏ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c96", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🦁", type: "emoji" }, max_lines: 1, text: "Vua sư tử", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c97", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🐯", type: "emoji" }, max_lines: 1, text: "Hổ báo", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c98", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🦅", type: "emoji" }, max_lines: 1, text: "Đại bàng", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🌈 Cảm Xúc", items: [
    { overlay_id: "c99", source: "remote", caption: { background: { colors: ["#FFD194", "#70E1F5"] }, icon: { data: "😄", type: "emoji" }, max_lines: 1, text: "Vui vẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c100", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "😢", type: "emoji" }, max_lines: 1, text: "Buồn rười rượi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c101", source: "remote", caption: { background: { colors: ["#ED213A", "#93291E"] }, icon: { data: "😡", type: "emoji" }, max_lines: 1, text: "Tức giận", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c102", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "😱", type: "emoji" }, max_lines: 1, text: "Sợ hãi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c103", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "😳", type: "emoji" }, max_lines: 1, text: "Ngại ngùng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c104", source: "remote", caption: { background: { colors: ["#BDC3C7", "#2C3E50"] }, icon: { data: "😪", type: "emoji" }, max_lines: 1, text: "Mệt mỏi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c105", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "😲", type: "emoji" }, max_lines: 1, text: "Ngạc nhiên chưa", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c106", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "😐", type: "emoji" }, max_lines: 1, text: "Bình thản", text_color: "#000000E6", type: "static_content" } }
  ]},
  { section: "🌍 Du Lịch", items: [
    { overlay_id: "c107", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Biển xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c108", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "⛰️", type: "emoji" }, max_lines: 1, text: "Núi cao", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c109", source: "remote", caption: { background: { colors: ["#56AB2F", "#A8E063"] }, icon: { data: "🌲", type: "emoji" }, max_lines: 1, text: "Rừng xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c110", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🏜️", type: "emoji" }, max_lines: 1, text: "Sa mạc", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c111", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🏙️", type: "emoji" }, max_lines: 1, text: "Phố thị", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c112", source: "remote", caption: { background: { colors: ["#F6D365", "#FDA085"] }, icon: { data: "🌾", type: "emoji" }, max_lines: 1, text: "Đồng quê", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c113", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Bay đi đâu đó", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c114", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "🏨", type: "emoji" }, max_lines: 1, text: "Khách sạn view xịn", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💻 Công Nghệ", items: [
    { overlay_id: "c115", source: "remote", caption: { background: { colors: ["#000000", "#434343"] }, icon: { data: "💻", type: "emoji" }, max_lines: 1, text: "Cày code", text_color: "#39FF14E6", type: "static_content" } },
    { overlay_id: "c116", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "📱", type: "emoji" }, max_lines: 1, text: "Game mobile", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c117", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🖥️", type: "emoji" }, max_lines: 1, text: "PC Master Race", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c118", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🤖", type: "emoji" }, max_lines: 1, text: "AI Bot", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c119", source: "remote", caption: { background: { colors: ["#654EA3", "#EAAFC8"] }, icon: { data: "🥽", type: "emoji" }, max_lines: 1, text: "VR World", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🏋️ Thể Hình", items: [
    { overlay_id: "c120", source: "remote", caption: { background: { colors: ["#434343", "#000000"] }, icon: { data: "🏋️", type: "emoji" }, max_lines: 1, text: "Đi tập gym", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c121", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "🧘", type: "emoji" }, max_lines: 1, text: "Thiền định", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c122", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🏃", type: "emoji" }, max_lines: 1, text: "Chạy bộ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c123", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🏊", type: "emoji" }, max_lines: 1, text: "Bơi lội", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c124", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🏋️", type: "emoji" }, max_lines: 1, text: "Tạ nặng vcl", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c125", source: "remote", caption: { background: { colors: ["#8E0E00", "#1F1C18"] }, icon: { data: "🥊", type: "emoji" }, max_lines: 1, text: "Boxing", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎮 Trò Chơi Khác", items: [
    { overlay_id: "c126", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "♟️", type: "emoji" }, max_lines: 1, text: "Cờ vua", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c127", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🎲", type: "emoji" }, max_lines: 1, text: "Cờ tỷ phú", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c128", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🃏", type: "emoji" }, max_lines: 1, text: "Bài Poker", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c129", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🎯", type: "emoji" }, max_lines: 1, text: "Bắn súng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c130", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🚗", type: "emoji" }, max_lines: 1, text: "Đua xe", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "✨ Thần Tượng", items: [
    { overlay_id: "c131", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🌟", type: "emoji" }, max_lines: 1, text: "Idol của lòng em", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c132", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "💖", type: "emoji" }, max_lines: 1, text: "Mãi yêu anh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c133", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "Visual top 1", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c134", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Main Vocal", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c135", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🕺", type: "emoji" }, max_lines: 1, text: "Main Dancer", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🧘‍♀️ Chill & Healing", items: [
    { overlay_id: "c136", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "🌿", type: "emoji" }, max_lines: 1, text: "Chữa lành", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c137", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🕊️", type: "emoji" }, max_lines: 1, text: "Bình yên", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c138", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🍵", type: "emoji" }, max_lines: 1, text: "Trà chiều", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c139", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng ấm", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c140", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Đêm an lành", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🤡 Meme Vui Nhộn", items: [
    { overlay_id: "c141", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "🤣", type: "emoji" }, max_lines: 1, text: "Cười ẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c142", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "Gét gô", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c143", source: "remote", caption: { background: { colors: ["#673AB7", "#512DA8"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Hề", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c144", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "🐧", type: "emoji" }, max_lines: 1, text: "Cánh cụt", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c145", source: "remote", caption: { background: { colors: ["#FF5722", "#E64A19"] }, icon: { data: "🐸", type: "emoji" }, max_lines: 1, text: "Ếch xanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c146", source: "remote", caption: { background: { colors: ["#4CAF50", "#2E7D32"] }, icon: { data: "🦖", type: "emoji" }, max_lines: 1, text: "Khủng long", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c147", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "👽", type: "emoji" }, max_lines: 1, text: "Người ngoài hành tinh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c148", source: "remote", caption: { background: { colors: ["#607D8B", "#455A64"] }, icon: { data: "🤖", type: "emoji" }, max_lines: 1, text: "Robot", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c149", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "👻", type: "emoji" }, max_lines: 1, text: "Ma lanh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c150", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "💩", type: "emoji" }, max_lines: 1, text: "Cục vàng", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🏫 Học Sinh - Sinh Viên", items: [
    { overlay_id: "c151", source: "remote", caption: { background: { colors: ["#2196F3", "#1976D2"] }, icon: { data: "🎒", type: "emoji" }, max_lines: 1, text: "Tới trường", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c152", source: "remote", caption: { background: { colors: ["#F44336", "#D32F2F"] }, icon: { data: "📝", type: "emoji" }, max_lines: 1, text: "Kiểm tra 15p", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c153", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "📚", type: "emoji" }, max_lines: 1, text: "Mượn vở chép bài", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c154", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "🍳", type: "emoji" }, max_lines: 1, text: "Trốn học đi chơi", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c155", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Tốt nghiệp rồi", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "💼 Công Sở", items: [
    { overlay_id: "c156", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Sáng uống cf", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c157", source: "remote", caption: { background: { colors: ["#F44336", "#B71C1C"] }, icon: { data: "📉", type: "emoji" }, max_lines: 1, text: "Sếp mắng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c158", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "💰", type: "emoji" }, max_lines: 1, text: "Lương về", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c159", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "⏰", type: "emoji" }, max_lines: 1, text: "Đúng giờ về", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c160", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "📊", type: "emoji" }, max_lines: 1, text: "Họp team", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🛒 Mua Sắm", items: [
    { overlay_id: "c161", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Sale 50%", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c162", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "👗", type: "emoji" }, max_lines: 1, text: "Thử đồ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c163", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "💳", type: "emoji" }, max_lines: 1, text: "Quẹt thẻ", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c164", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🛒", type: "emoji" }, max_lines: 1, text: "Đẩy xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c165", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "📦", type: "emoji" }, max_lines: 1, text: "Bóc hộp", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🌤 Thời Tiết", items: [
    { overlay_id: "c166", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Nắng chói chang", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c167", source: "remote", caption: { background: { colors: ["#56CCF2", "#2F80ED"] }, icon: { data: "🌧️", type: "emoji" }, max_lines: 1, text: "Mưa tầm tã", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c168", source: "remote", caption: { background: { colors: ["#D3CCE3", "#E9E4F0"] }, icon: { data: "☁️", type: "emoji" }, max_lines: 1, text: "Trời âm u", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c169", source: "remote", caption: { background: { colors: ["#a8c0ff", "#3f2b96"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Đêm trăng sáng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c170", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "⛈️", type: "emoji" }, max_lines: 1, text: "Sấm chớp", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🚗 Phương Tiện", items: [
    { overlay_id: "c171", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "🚗", type: "emoji" }, max_lines: 1, text: "Lái xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c172", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200"] }, icon: { data: "🏍️", type: "emoji" }, max_lines: 1, text: "Xe máy", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c173", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🚲", type: "emoji" }, max_lines: 1, text: "Đạp xe", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c174", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🛵", type: "emoji" }, max_lines: 1, text: "Chạy grab", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c175", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "🚌", type: "emoji" }, max_lines: 1, text: "Bắt xe bus", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎁 Quà Tặng", items: [
    { overlay_id: "c176", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Quà sinh nhật", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c177", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🎂", type: "emoji" }, max_lines: 1, text: "Thổi nến", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c178", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎈", type: "emoji" }, max_lines: 1, text: "Bóng bay", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c179", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "💌", type: "emoji" }, max_lines: 1, text: "Thư tình", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c180", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "🌹", type: "emoji" }, max_lines: 1, text: "Tặng hoa", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎵 Âm Nhạc", items: [
    { overlay_id: "c181", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🎧", type: "emoji" }, max_lines: 1, text: "Nghe nhạc", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c182", source: "remote", caption: { background: { colors: ["#3A1C71", "#D76D77"] }, icon: { data: "🎸", type: "emoji" }, max_lines: 1, text: "Đàn guitar", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c183", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🎹", type: "emoji" }, max_lines: 1, text: "Piano", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c184", source: "remote", caption: { background: { colors: ["#FFB75E", "#ED8F03"] }, icon: { data: "🎤", type: "emoji" }, max_lines: 1, text: "Hát karaoke", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c185", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🥁", type: "emoji" }, max_lines: 1, text: "Chơi trống", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "📸 Nhiếp Ảnh", items: [
    { overlay_id: "c186", source: "remote", caption: { background: { colors: ["#141E30", "#243B55"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Chụp ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c187", source: "remote", caption: { background: { colors: ["#4CAF50", "#388E3C"] }, icon: { data: "📸", type: "emoji" }, max_lines: 1, text: "Sống ảo", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c188", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "📹", type: "emoji" }, max_lines: 1, text: "Quay vlog", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c189", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎞️", type: "emoji" }, max_lines: 1, text: "Phim cũ", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c190", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "🖼️", type: "emoji" }, max_lines: 1, text: "Khung hình", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎮 Trò Chơi Khác 2", items: [
    { overlay_id: "c191", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "♟️", type: "emoji" }, max_lines: 1, text: "Cờ vua", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c192", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🎲", type: "emoji" }, max_lines: 1, text: "Cờ tỷ phú", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c193", source: "remote", caption: { background: { colors: ["#FF512F", "#DD2476"] }, icon: { data: "🃏", type: "emoji" }, max_lines: 1, text: "Bài Poker", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c194", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🎯", type: "emoji" }, max_lines: 1, text: "Bắn súng", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c195", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🚗", type: "emoji" }, max_lines: 1, text: "Đua xe", text_color: "#FFFFFFE6", type: "static_content" } }
  ]},
  { section: "🎉 Lễ Hội & Sự Kiện", items: [
    { overlay_id: "c196", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819"] }, icon: { data: "🎉", type: "emoji" }, max_lines: 1, text: "Party time", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c197", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Nâng ly", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c198", source: "remote", caption: { background: { colors: ["#00B4DB", "#0083B0"] }, icon: { data: "🎆", type: "emoji" }, max_lines: 1, text: "Pháo hoa", text_color: "#FFFFFFE6", type: "static_content" } },
    { overlay_id: "c199", source: "remote", caption: { background: { colors: ["#FFD700", "#FF8C00"] }, icon: { data: "🎊", type: "emoji" }, max_lines: 1, text: "Chúc mừng", text_color: "#000000E6", type: "static_content" } },
    { overlay_id: "c200", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🎂", type: "emoji" }, max_lines: 1, text: "Happy Birthday", text_color: "#000000E6", type: "static_content" } }
  ]}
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

  // CHÈN 200 CAPTION VÀO LOCKET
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
