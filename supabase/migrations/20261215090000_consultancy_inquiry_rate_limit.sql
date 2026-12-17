create table public.consultancy_inquiry_rate_limits (
  rate_key text not null check (length(rate_key) = 64),
  window_started_at timestamptz not null,
  attempt_count integer not null default 1 check (attempt_count between 1 and 5),
  primary key (rate_key, window_started_at)
);

create index consultancy_inquiry_rate_limits_window_idx
  on public.consultancy_inquiry_rate_limits (window_started_at);

alter table public.consultancy_inquiry_rate_limits enable row level security;
revoke all on public.consultancy_inquiry_rate_limits from public, anon, authenticated;

create or replace function public.consume_consultancy_inquiry_rate_limit(target_rate_limit_key text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  limit_count integer;
begin
  if target_rate_limit_key is null or length(target_rate_limit_key) <> 64 then
    raise exception 'Invalid rate limit key';
  end if;

  insert into public.consultancy_inquiry_rate_limits (rate_key, window_started_at, attempt_count)
  values (target_rate_limit_key, date_trunc('hour', now()), 1)
  on conflict (rate_key, window_started_at) do update
    set attempt_count = public.consultancy_inquiry_rate_limits.attempt_count + 1
    where public.consultancy_inquiry_rate_limits.attempt_count < 5
  returning attempt_count into limit_count;

  delete from public.consultancy_inquiry_rate_limits
  where window_started_at < date_trunc('hour', now()) - interval '48 hours';

  return limit_count is not null;
end;
$$;

revoke all on function public.consume_consultancy_inquiry_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_consultancy_inquiry_rate_limit(text) to service_role;
