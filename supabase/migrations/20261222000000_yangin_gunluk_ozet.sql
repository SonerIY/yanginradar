-- Supabase egress'ini düşürmek için: sayfalar binlerce `fires` satırını
-- indirip JavaScript'te saymak yerine bu fonksiyonla özet (gün + il bazlı
-- sayım) alır. Bir yıllık özet ~15 KB; eski yöntem ~3 MB indiriyordu.
--
-- Supabase SQL Editor'de bir kez çalıştırın. Veri silmez, tablo değiştirmez.

create or replace function public.yangin_gunluk_ozet(
  p_baslangic date,
  p_bitis     date default null,
  p_il_slug   text default null
)
returns json
language sql
stable
set search_path = public
as $$
  with secili as (
    select acq_date, confidence, frp, il_slug, il_name
    from fires
    where acq_date >= p_baslangic
      and (p_bitis is null or acq_date <= p_bitis)
      and (p_il_slug is null or il_slug = p_il_slug)
      and confidence in ('h', 'n')
  )
  select json_build_object(
    -- Gün bazlı: t = tarih, h = yüksek güven, n = orta güven, f = en yüksek FRP
    'gunluk', coalesce((
      select json_agg(json_build_object('t', g.acq_date, 'h', g.h, 'n', g.n, 'f', g.f) order by g.acq_date)
      from (
        select acq_date,
               count(*) filter (where confidence = 'h') as h,
               count(*) filter (where confidence = 'n') as n,
               coalesce(max(frp), 0) as f
        from secili
        group by acq_date
      ) g
    ), '[]'::json),
    -- İl bazlı sayım (çoktan aza)
    'iller', coalesce((
      select json_agg(json_build_object('slug', i.il_slug, 'name', i.il_name, 'adet', i.adet) order by i.adet desc)
      from (
        select il_slug, max(il_name) as il_name, count(*) as adet
        from secili
        where il_slug is not null and il_slug <> ''
          and il_name is not null and il_name <> ''
        group by il_slug
      ) i
    ), '[]'::json)
  )
$$;

-- Yalnızca sunucu (service_role) çağırabilsin; anon anahtarla dışarıdan çağrılamasın.
revoke all on function public.yangin_gunluk_ozet(date, date, text) from public, anon, authenticated;
grant execute on function public.yangin_gunluk_ozet(date, date, text) to service_role;

-- İl sayfası sorguları için (il + tarih)
create index if not exists fires_il_slug_acq_date_idx on public.fires (il_slug, acq_date);

-- PostgREST'in yeni fonksiyonu hemen görmesi için
notify pgrst, 'reload schema';
