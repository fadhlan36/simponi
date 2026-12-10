-- =============================================================
-- Seed opsional: target contoh untuk akun yang belum punya target.
-- Jalankan SETELAH kamu daftar akun di aplikasi.
-- Aman dijalankan berkali-kali (akun yang sudah punya target dilewati).
-- =============================================================

do $$
declare
  v_user uuid;
  v_goal uuid;
begin
  for v_user in
    select u.id
      from auth.users u
     where not exists (
       select 1 from public.goals g where g.user_id = u.id
     )
  loop
    insert into public.goals (user_id, title, emoji, target_amount, deadline)
    values (v_user, 'Tabungan Kamera', '📷', 6800000, current_date + 170)
    returning id into v_goal;

    insert into public.transactions (user_id, goal_id, type, amount, note, created_at)
    select
      v_user,
      v_goal,
      'deposit',
      data.amount,
      data.note,
      now() - make_interval(days => data.days_ago)
    from (
      values
        (500000::numeric, 'Nabung lagi'::text, 2),
        (300000::numeric, 'Sisihkan uang jajan'::text, 8),
        (250000::numeric, null::text, 16),
        (400000::numeric, 'Bonus proyek kecil'::text, 23),
        (300000::numeric, null::text, 30)
    ) as data (amount, note, days_ago);

    insert into public.goals (user_id, title, emoji, target_amount, deadline)
    values (v_user, 'Headphone Baru', '🎧', 2000000, current_date + 90)
    returning id into v_goal;

    insert into public.transactions (user_id, goal_id, type, amount, note, created_at)
    values (v_user, v_goal, 'deposit', 1500000, 'Beli headphone', now() - interval '12 days');

    insert into public.goals (user_id, title, emoji, target_amount, deadline)
    values (v_user, 'Liburan ke Bali', '🌴', 5000000, current_date + 300)
    returning id into v_goal;

    insert into public.transactions (user_id, goal_id, type, amount, note, created_at)
    values (v_user, v_goal, 'deposit', 1200000, 'Awal tabungan liburan', now() - interval '40 days');

    update public.goals g
       set saved_amount = coalesce((
             select sum(case when t.type = 'deposit' then t.amount else -t.amount end)
               from public.transactions t
              where t.goal_id = g.id
           ), 0)
     where g.user_id = v_user;

    raise notice 'Seed dibuat untuk user %', v_user;
  end loop;
end $$;
