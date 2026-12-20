-- Site-wide "booking paused" switch.
-- admin_settings is a key/value table, so the flag is stored as the text
-- 'true' / 'false' like the other boolean settings (e.g. whatsapp_otp_test_mode).
-- Defaults to 'false': online registration and booking are paused until an
-- admin turns it on from Admin → Settings.
insert into admin_settings (key, value, description)
values (
  'booking_enabled',
  'false',
  'When false, online registration, login and booking are paused and customers are sent to WhatsApp.'
)
on conflict (key) do nothing;
