-- Optional seed data for local testing.

insert into public.tools (slug, seo_title, seo_description, popularity_score, featured, sponsored)
values
  ('white-screen', 'White Screen — Fullscreen White Display (Free)', 'Turn your monitor into a pure white screen for lighting, cleaning, and dead pixel checks. Free, instant, no download.', 96, true, false)
on conflict (slug) do nothing;

insert into public.feedback (tool_slug, value, note)
values
  ('word-counter', 'helpful', null),
  (null, 'suggestion', 'A QR code generator would be great — contact: test@example.com')
on conflict do nothing;
