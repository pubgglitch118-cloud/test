NODE_ENV=development
PORT=3000
APP_ORIGIN=http://localhost:3000

# PostgreSQL
DATABASE_URL=postgresql://postgres:change_me@localhost:5432/tenvora

# JWT secrets - generate long random values
JWT_ACCESS_SECRET=replace_with_a_long_random_secret_at_least_32_chars
JWT_REFRESH_SECRET=replace_with_another_long_random_secret_at_least_32_chars
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=30d

# Cookies
ACCESS_COOKIE_NAME=tenvora_access
REFRESH_COOKIE_NAME=tenvora_refresh
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax

# Google OAuth / GIS
GOOGLE_CLIENT_ID=723813921538-mo8fknag5hahe1vpf9bmhmjreqjbk77r.apps.googleusercontent.com
# IMPORTANT: keep this only in .env on the server, never in frontend files.
GOOGLE_CLIENT_SECRET=replace_with_your_google_client_secret_here

# Optional admin setup
ADMIN_EMAIL=tenvora@tenvora.online

# ════════════════════════════════════════════════════════════════
#  TENVORA AI MARKETING ENGINE  (fill these when you obtain keys)
# ════════════════════════════════════════════════════════════════

# Supabase (server-side worker uses the SERVICE ROLE key — keep secret!)
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=replace_with_supabase_service_role_key
WORKER_INTERVAL_MS=30000

# AI VIDEO PROVIDER: programmatic (free, default) | veo | sora | runway | heygen
AI_VIDEO_PROVIDER=programmatic
AI_VIDEO_API_KEY=
HEYGEN_API_KEY=

# SOCIAL PUBLISHING — set SOCIAL_LIVE=1 only after real keys are in place
SOCIAL_LIVE=

# YouTube Data API v3 (Google Cloud OAuth)
YOUTUBE_CLIENT_ID=
YOUTUBE_CLIENT_SECRET=

# TikTok Content Posting API (TikTok for Developers)
TIKTOK_CLIENT_KEY=
TIKTOK_CLIENT_SECRET=

# Instagram Graph API (Meta for Developers — Business/Creator account)
META_APP_ID=
META_APP_SECRET=
