import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { useProductStore } from '../lib/store'

const aestheticFilters = [
  { id: 'minimalist', label: 'مینیمالیست' },
  { id: 'avant-garde', label: 'آوانگارد' },
  { id: 'heritage', label: 'کلاسیک' },
  { id: 'architectural', label: 'معماری' },
]

export default function Collections() {
  const [searchParams] = useSearchParams()
  const { products, categories, fetchProducts, fetchCategories, loading } = useProductStore()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [selectedAesthetic, setSelectedAesthetic] = useState('')
  const [sortBy, setSortBy] = useState('')

  useEffect(() => { fetchCategories() }, [])

  useEffect(() => {
    const params = {}
    if (selectedCategory) params['category__slug'] = selectedCategory
    if (selectedAesthetic) params['aesthetic_tags__contains'] = selectedAesthetic
    if (sortBy === 'price_asc') params['ordering'] = 'price'
    if (sortBy === 'price_desc') params['ordering'] = '-price'
    if (sortBy === 'newest') params['ordering'] = '-created_at'
    fetchProducts(params)
  }, [selectedCategory, selectedAesthetic, sortBy])

  return (
    <div className="pt-28 pb-24 max-w-container mx-auto px-5 md:px-edge">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-label text-[10px] text-on-surface-variant mb-8">
        <Link to="/" className="hover:text-primary transition-colors">خانه</Link>
        <Icon name="chevron_right" className="text-[10px] rotate-180" size={12} />
        <span className="text-on-surface">مجموعه‌ها</span>
      </nav>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-on-surface">
            مجموعه <span className="gold-text">محصولات</span>
          </h1>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            {products.length} محصول
          </p>
        </div>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface-container px-5 py-2.5 border border-outline-variant hover:border-primary
                       transition-all font-label text-[10px] uppercase tracking-widest text-on-surface
                       appearance-none cursor-pointer pr-10 rounded-lg"
          >
            <option value="">پیشنهادی</option>
            <option value="price_asc">ارزان‌ترین</option>
            <option value="price_desc">گران‌ترین</option>
            <option value="newest">جدیدترین</option>
          </select>
          <Icon name="expand_more" className="absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none" size={16} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="glass-card p-6 sticky top-28 rounded-xl space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base text-primary">فیلترها</h2>
              <Icon name="tune" className="text-primary/60" size={18} />
            </div>

            {/* Categories */}
            <div className="space-y-3">
              <h3 className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">دسته‌بندی</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="radio" name="cat" checked={!selectedCategory}
                    onChange={() => setSelectedCategory('')}
                    className="w-3.5 h-3.5 bg-transparent border-outline-variant text-primary focus:ring-primary focus:ring-offset-0" />
                  <span className="font-body text-xs text-on-surface-variant group-hover:text-primary transition-colors">همه</span>
                </label>
                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="cat" checked={selectedCategory === cat.slug}
                      onChange={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                      className="w-3.5 h-3.5 bg-transparent border-outline-variant text-primary focus:ring-primary focus:ring-offset-0" />
                    <span className="font-body text-xs text-on-surface-variant group-hover:text-primary transition-colors">
                      {cat.name_fa || cat.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Aesthetic */}
            <div className="space-y-3">
              <h3 className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">سبک</h3>
              <div className="flex flex-wrap gap-1.5">
                {aestheticFilters.map((a) => (
                  <button key={a.id}
                    onClick={() => setSelectedAesthetic(selectedAesthetic === a.id ? '' : a.id)}
                    className={`px-3 py-1 text-[10px] border rounded-full transition-all ${
                      selectedAesthetic === a.id
                        ? 'border-primary text-primary bg-primary/5'
                        : 'border-outline-variant text-on-surface-variant hover:border-primary'
                    }`}>
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="space-y-3">
              <h3 className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">قیمت</h3>
              <input type="range" className="w-full h-1 bg-outline-variant appearance-none cursor-pointer accent-primary rounded-full" />
              <div className="flex justify-between font-label text-[10px] text-on-surface-variant" dir="ltr">
                <span>$500</span>
                <span>$15,000+</span>
              </div>
            </div>

            <button
              onClick={() => { setSelectedCategory(''); setSelectedAesthetic(''); setSortBy(''); }}
              className="w-full py-2.5 border border-outline-variant rounded-lg font-label text-[10px]
                         uppercase tracking-widest hover:bg-white/5 hover:border-primary transition-all">
              پاک کردن
            </button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 gap-y-10">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[3/4] shimmer-loading rounded-lg mb-3" />
                  <div className="h-3 shimmer-loading rounded w-3/4 mb-1.5" />
                  <div className="h-2.5 shimmer-loading rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <Icon name="search_off" className="text-on-surface-variant/20 mx-auto mb-4" size={48} />
              <p className="font-body text-sm text-on-surface-variant">محصولی یافت نشد</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 gap-y-10">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
