import { Link } from 'react-router-dom';
import { ArrowUpRight, Package } from 'lucide-react';
import { SPECIES } from '../data/catalog';
import { useLang } from '../lib/lang';
import { useStorefront } from '../store/storefront';
import ProductCard from '../components/sections/ProductCard';
import Reveal from '../components/ui/Reveal';
import Tilt3D from '../components/ui/Tilt3D';
import {
  BaladiCatEmblem,
  BaladiDogEmblem,
  BaladiGridBackground,
  DiamondBadge,
  ZigZagBand,
} from '../components/brand/Ornaments';
import { Thunder } from '../components/brand/Ornaments2';

export default function ShopPage() {
  const { t, lang } = useLang();
  const products = useStorefront((s) => s.products);
  const settings = useStorefront((s) => s.settings);
  const isLoadingCatalog = useStorefront((s) => s.isLoadingCatalog);

  const dogProducts = products.filter((p) => p.species === 'dog');
  const catProducts = products.filter((p) => p.species === 'cat');

  return (
    <div className="min-h-[85vh] bg-white pt-[68px] md:pt-[84px]">
      {/* ── COMPACT TWO WORLDS CARDS ───────────────────────────── */}
      <section className="relative overflow-hidden bg-white py-8 md:py-10">
        <div className="u-container">
          <div className="mb-5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="t-eyebrow text-baladi-red">{t('المتجر', 'THE SHOP')}</p>
              <h1 className="t-display mt-1 text-[clamp(1.75rem,3.6vw,2.6rem)]">
                {t('اختَر', 'Choose Your')} <span className="text-baladi-red">{t('عالم أليفك', "Pet's World")}</span>
              </h1>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-ink/70">
              <Package className="h-4 w-4 text-baladi-red" />
              {settings?.free_shipping_threshold
                ? t(
                    `شحن مجاني فوق ${settings.free_shipping_threshold} ج.م`,
                    `Free shipping from ${settings.free_shipping_threshold} EGP`
                  )
                : t('توصيل لكل المحافظات', 'Nationwide delivery')}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {(['cats', 'dogs'] as const).map((key, idx) => {
              const s = SPECIES[key];
              const isCat = key === 'cats';
              return (
                <Reveal key={key} delay={idx * 0.06}>
                  <Tilt3D strength={5}>
                    <Link
                      to={`/${key}`}
                      className={`group relative flex min-h-[175px] sm:min-h-[195px] md:min-h-[210px] flex-col overflow-hidden rounded-[28px] ${
                        isCat ? 'theme-cat bg-baladi-red' : 'theme-dog bg-baladi-green'
                      }`}
                    >
                      <div
                        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
                        style={{ backgroundImage: 'radial-gradient(circle at 20% 10%, #fff 0%, transparent 45%)' }}
                      />
                      <BaladiGridBackground opacity={0.14} />
                      <Thunder color="rgba(251,187,33,.9)" height={14} className="absolute inset-x-0 top-0" />
                      <div className="absolute -bottom-5 end-[-2%] opacity-20 transition-transform duration-700 group-hover:scale-110">
                        {isCat ? (
                          <BaladiCatEmblem size={140} color="#FFFFFF" />
                        ) : (
                          <BaladiDogEmblem size={140} color="#FFFFFF" />
                        )}
                      </div>
                      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-7">
                        <div className="flex items-start justify-between">
                          <div>
                            {s.eyebrow[lang] && <p className="t-eyebrow text-white/90">{s.eyebrow[lang]}</p>}
                            <h2 className="t-display mt-1 text-[clamp(1.8rem,3.6vw,2.6rem)] text-white">
                              {s.name[lang]}
                            </h2>
                          </div>
                          <DiamondBadge size={30} ink="#23254F" accent="#FBBB21" dot="#FBF6EE" />
                        </div>
                        <div className="mt-auto pt-4">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-[12.5px] font-black text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-ink">
                            {t('شاهد المزيد', 'See More')} <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </Tilt3D>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ALL PRODUCTS (DOGS FIRST, THEN CATS) ───────────────── */}
      <section className="border-t hairline bg-white py-10 md:py-14">
        <div className="u-container space-y-12">
          {isLoadingCatalog && products.length === 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-80 animate-pulse rounded-[24px] border hairline bg-white p-5">
                  <div className="h-44 rounded-2xl bg-ink/[0.06]" />
                  <div className="mt-4 h-3 w-1/2 rounded-full bg-ink/[0.08]" />
                  <div className="mt-2 h-4 w-3/4 rounded-full bg-ink/[0.08]" />
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Dogs first */}
              {dogProducts.length > 0 && (
                <div className="theme-dog">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="t-eyebrow text-baladi-green">{t('منتجات الكلاب', 'DOGS')}</p>
                      <h2 className="t-display mt-1 text-[clamp(1.5rem,3vw,2.2rem)] text-ink">
                        {t('كلاب', 'Dogs')} · {dogProducts.length}
                      </h2>
                    </div>
                    <Link
                      to="/dogs"
                      className="text-[12px] font-black uppercase tracking-[0.14em] text-baladi-green hover:underline"
                    >
                      {t('تصفح الكلاب', 'View dogs')} <ArrowUpRight className="inline h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
                    {dogProducts.map((p, i) => (
                      <Reveal key={p.id} delay={i * 0.04}>
                        <ProductCard product={p} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              {/* Cats second */}
              {catProducts.length > 0 && (
                <div className="theme-cat border-t hairline pt-10">
                  <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="t-eyebrow text-baladi-red">{t('منتجات القطط', 'CATS')}</p>
                      <h2 className="t-display mt-1 text-[clamp(1.5rem,3vw,2.2rem)] text-ink">
                        {t('قطط', 'Cats')} · {catProducts.length}
                      </h2>
                    </div>
                    <Link
                      to="/cats"
                      className="text-[12px] font-black uppercase tracking-[0.14em] text-baladi-red hover:underline"
                    >
                      {t('تصفح القطط', 'View cats')} <ArrowUpRight className="inline h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
                    {catProducts.map((p, i) => (
                      <Reveal key={p.id} delay={i * 0.04}>
                        <ProductCard product={p} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ZigZagBand color="#FBBB21" height={20} className="opacity-60" />
    </div>
  );
}
