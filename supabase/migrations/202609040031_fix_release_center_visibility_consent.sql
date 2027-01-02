-- Restore explicit public-consent release behavior (from 202608100020)
-- while preserving public media promotion checks (from 202608120023).
-- Trial rows may remain visibility='Pengurus'; the authorized release creates a public production clone.
begin;

create or replace function public.release_content_to_production(
  p_entity_type text,
  p_source_test_id uuid,
  p_expected_version integer,
  p_idempotency_key uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, storage
as $$
declare
  result jsonb;
  production_id uuid;
  v_public_media_url text;
  v_public_media_path text;
begin
  if auth.uid() is null then raise exception 'AUTHENTICATION_REQUIRED'; end if;
  if not public.has_permission('content:release') then raise exception 'PRODUCTION_RELEASE_FORBIDDEN'; end if;
  if not coalesce((select enabled from public.integration_feature_flags where key = 'content_production_release_enabled'), false) then
    raise exception 'PRODUCTION_RELEASE_DISABLED';
  end if;
  if p_idempotency_key is null then raise exception 'IDEMPOTENCY_KEY_REQUIRED'; end if;

  select r.result into result
  from public.content_production_release_receipts r
  where r.actor_user_id = auth.uid()
    and r.idempotency_key = p_idempotency_key;
  if found then return result; end if;

  if (select count(*) from public.content_production_release_receipts where actor_user_id = auth.uid() and created_at > now() - interval '15 minutes') >= 15 then
    raise exception 'PRODUCTION_RELEASE_RATE_LIMITED';
  end if;

  perform set_config('app.content_production_release', 'authorized', true);

  if p_entity_type = 'article' then
    if not exists (
      select 1 from public.content_articles
      where id = p_source_test_id
        and environment = 'test'
        and workflow_status = 'Siap publik'
        and version = p_expected_version
        and archived_at is null
    ) then
      raise exception 'ARTICLE_NOT_RELEASE_READY';
    end if;

    select public.content_article_public_media_path(id, cover_image_path)
      into v_public_media_path
    from public.content_articles
    where id = p_source_test_id;

    if coalesce(v_public_media_path, '') <> '' then
      if not exists (
        select 1 from storage.objects o
        where o.bucket_id = 'content-article-public-media'
          and o.name = v_public_media_path
      ) then
        raise exception 'ARTICLE_PUBLIC_MEDIA_REQUIRED';
      end if;
      v_public_media_url := 'supabase-storage://content-article-public-media/' || v_public_media_path;
    else
      v_public_media_url := '';
    end if;

    insert into public.content_articles (
      slug, title, excerpt, body, category, tags, cover_image_url, author_label,
      visibility, workflow_status, source_verified, version, created_by, reviewed_by,
      published_by, reviewed_at, published_at, environment, released_from_test_id
    )
    select
      slug, title, excerpt, body, category, tags,
      coalesce(nullif(v_public_media_url, ''), cover_image_url),
      author_label, 'Publik', 'Siap publik', true, 1, created_by, auth.uid(),
      auth.uid(), now(), now(), 'production', id
    from public.content_articles
    where id = p_source_test_id
    returning id into production_id;

  elsif p_entity_type = 'program' then
    if not exists (
      select 1 from public.content_programs
      where id = p_source_test_id
        and environment = 'test'
        and status = 'Siap publik'
        and version = p_expected_version
        and archived_at is null
    ) then
      raise exception 'PROGRAM_NOT_RELEASE_READY';
    end if;

    insert into public.content_programs (
      title, category, pillar, description, schedule_day, schedule_time, location,
      speaker_label, poster_url, visibility, status, source_verified, version,
      environment, created_by, reviewed_by, reviewed_at, released_from_test_id
    )
    select
      title, category, pillar, description, schedule_day, schedule_time, location,
      speaker_label, poster_url, 'Publik', 'Siap publik', true, 1,
      'production', created_by, auth.uid(), now(), id
    from public.content_programs
    where id = p_source_test_id
    returning id into production_id;

  elsif p_entity_type = 'agenda' then
    if not exists (
      select 1 from public.content_agenda
      where id = p_source_test_id
        and environment = 'test'
        and status = 'Siap publik'
        and version = p_expected_version
        and archived_at is null
    ) then
      raise exception 'AGENDA_NOT_RELEASE_READY';
    end if;

    insert into public.content_agenda (
      title, category, description, event_date, event_time, location,
      visibility, status, source_verified, version, environment,
      created_by, reviewed_by, reviewed_at, released_from_test_id
    )
    select
      title, category, description, event_date, event_time, location,
      'Publik', 'Siap publik', true, 1, 'production',
      created_by, auth.uid(), now(), id
    from public.content_agenda
    where id = p_source_test_id
    returning id into production_id;

  else
    raise exception 'UNKNOWN_RELEASE_ENTITY';
  end if;

  result := jsonb_build_object(
    'entity_type', p_entity_type,
    'source_test_id', p_source_test_id,
    'production_id', production_id,
    'released', true,
    'public_media_path', v_public_media_path
  );

  insert into public.audit_events (actor_user_id, action, entity_type, entity_id, before_snapshot, after_snapshot)
  values (
    auth.uid(),
    'content.production.release',
    'content_' || p_entity_type,
    production_id,
    jsonb_build_object('source_test_id', p_source_test_id),
    result
  );

  insert into public.content_production_release_receipts
  values (auth.uid(), p_idempotency_key, p_entity_type, p_source_test_id, production_id, result, now());

  return result;
end;
$$;

revoke all on function public.release_content_to_production(text, uuid, integer, uuid) from public, anon;
grant execute on function public.release_content_to_production(text, uuid, integer, uuid) to authenticated;

commit;
