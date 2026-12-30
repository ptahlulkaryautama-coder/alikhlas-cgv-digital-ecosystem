-- Allow promoted public-media storage URIs in content_articles.cover_image_url
-- while keeping arbitrary schemes blocked.
begin;

alter table public.content_articles
  drop constraint if exists content_articles_cover_image_url_check;

alter table public.content_articles
  add constraint content_articles_cover_image_url_check
  check (
    char_length(cover_image_url) <= 500
    and (
      cover_image_url = ''
      or cover_image_url ~ '^https://'
      or cover_image_url ~ '^supabase-storage://content-article-public-media/articles/[0-9a-f-]{36}/cover\.(jpg|jpeg|png|webp)$'
    )
  );

commit;
