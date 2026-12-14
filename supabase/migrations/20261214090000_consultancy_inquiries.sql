create table if not exists public.consultancy_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  hotel_name text not null check (char_length(hotel_name) between 1 and 160),
  focus_area text not null check (focus_area in (
    'Team workflows and follow-through',
    'Financial record organization',
    'Guest-service digital journeys',
    'I am still exploring'
  )),
  message text check (message is null or char_length(message) <= 2000),
  created_at timestamptz not null default now()
);

alter table public.consultancy_inquiries enable row level security;
revoke all on public.consultancy_inquiries from public, anon, authenticated;
grant insert on public.consultancy_inquiries to service_role;

create index if not exists consultancy_inquiries_created_at_idx
  on public.consultancy_inquiries (created_at desc);
