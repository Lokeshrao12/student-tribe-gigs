'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Filter, Search, SlidersHorizontal } from 'lucide-react'
import { Avatar, Badge } from '@/components/primitives'
import { gigListings } from '@/lib/gig-listings'

const quickFilters = [
  { label: 'All gigs', value: 'all' },
  { label: 'Beginner friendly', value: 'beginner' },
  { label: 'Verified brands', value: 'verified' },
  { label: 'Escrow funded', value: 'escrow' },
] as const

type QuickFilter = typeof quickFilters[number]['value']

export default function GigsPage() {
  const [query, setQuery] = useState('')
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedEffort, setSelectedEffort] = useState<string[]>([])
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all')
  const [filtersOpen, setFiltersOpen] = useState(true)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) {
        setQuery('')
        searchRef.current?.blur()
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const filteredGigs = useMemo(() => {
    const search = query.trim().toLowerCase()
    return gigListings.filter((gig) => {
      const searchableText = `${gig.title} ${gig.brand} ${gig.type} ${gig.proof} ${gig.description} ${gig.acceptanceCriteria.join(' ')}`
      const matchesSearch = !search || searchableText.toLowerCase().includes(search)
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(gig.type)
      const matchesEffort = selectedEffort.length === 0 || selectedEffort.some((effort) => {
        if (effort === 'Under 1 hour') return gig.hours < 1
        if (effort === '1–4 hours') return gig.hours >= 1 && gig.hours <= 4
        return gig.hours > 4
      })
      const matchesQuickFilter = quickFilter === 'all'
        || (quickFilter === 'beginner' && gig.beginnerFriendly)
        || (quickFilter === 'verified' && gig.verifiedBrand)
        || (quickFilter === 'escrow' && gig.escrowFunded)
      return matchesSearch && matchesType && matchesEffort && matchesQuickFilter
    })
  }, [query, quickFilter, selectedEffort, selectedTypes])

  function toggleFilter(current: string[], value: string) {
    return current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
  }

  function chooseQuickFilter(value: QuickFilter) {
    setQuickFilter(value)
    if (value === 'all') {
      setQuery('')
      setSelectedTypes([])
      setSelectedEffort([])
    }
  }

  function clearFilters() {
    setQuery('')
    setSelectedTypes([])
    setSelectedEffort([])
    setQuickFilter('all')
  }

  return (
    <main className="marketplace">
      <header className="marketplace-header">
        <Link className="student-brand" href="/"><span>ST</span><b>Gigs</b></Link>
        <div className="marketplace-search">
          <Search size={18} />
          <input ref={searchRef} aria-label="Search gigs" placeholder="Search gigs" value={query} onChange={(event) => setQuery(event.target.value)} />
          <kbd>Ctrl/⌘ K</kbd>
        </div>
        <Link className="marketplace-login" href="/login">Log in</Link>
      </header>

      <div className={`marketplace-layout ${filtersOpen ? 'filters-open' : 'filters-hidden'}`}>
        <aside className={`marketplace-filters ${filtersOpen ? '' : 'collapsed'}`} id="marketplace-filter-panel" aria-label="Gig filters">
          <h2><SlidersHorizontal size={18} /> Filters</h2>
          <fieldset>
            <legend>Gig type</legend>
            {['Content', 'Postering', 'Survey', 'Social', 'Photography'].map((type) => (
              <label key={type}>
                <input type="checkbox" checked={selectedTypes.includes(type)} onChange={() => setSelectedTypes((current) => toggleFilter(current, type))} /> {type}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Effort</legend>
            {['Under 1 hour', '1–4 hours', 'Half day'].map((effort) => (
              <label key={effort}>
                <input type="checkbox" checked={selectedEffort.includes(effort)} onChange={() => setSelectedEffort((current) => toggleFilter(current, effort))} /> {effort}
              </label>
            ))}
          </fieldset>
        </aside>

        <section className="marketplace-results">
          <div className="marketplace-title">
            <div><p>Explore</p><h1>Gigs for students</h1></div>
            <button type="button" aria-expanded={filtersOpen} aria-controls="marketplace-filter-panel" onClick={() => setFiltersOpen((open) => !open)}>
              <Filter size={16} /> {filtersOpen ? 'Hide filters' : 'Show filters'}
            </button>
          </div>
          <div className="marketplace-chips" aria-label="Quick filters">
            {quickFilters.map(({ label, value }) => (
              <button type="button" aria-pressed={quickFilter === value} className={quickFilter === value ? 'active' : ''} key={value} onClick={() => chooseQuickFilter(value)}>{label}</button>
            ))}
          </div>
          <div className="first-gig-callout">
            <span><strong>New here? Start with your first ₹500.</strong><small>Practice proof, guided application, clear next steps. No resume needed.</small></span>
            <Link href="/demo/first-500?gig=campus-reel">Try the guided first-gig track <ArrowRight size={16} /></Link>
          </div>
          <p className="marketplace-count" role="status">{filteredGigs.length} {filteredGigs.length === 1 ? 'gig' : 'gigs'} match your filters. Listings are sample data unless marked as the guided demo.</p>
          {filteredGigs.length ? (
            <div className="gig-grid marketplace-grid">
              {filteredGigs.map((gig) => {
                const guidedUrl = `/demo/first-500?gig=${gig.id}`
                return (
                  <article className="gig-card marketplace-gig" key={gig.id}>
                    <div className="gig-card-top"><Avatar name={gig.brand} initials={gig.brand.slice(0, 2)} /><Badge tone="lime">{gig.firstGig ? 'Guided demo' : 'Sample listing'}</Badge></div>
                    <h3><Link className="marketplace-gig-open" href={guidedUrl}>{gig.title}</Link></h3>
                    <p>{gig.brand} · {gig.type}</p>
                    <span className="proof-label">Proof: {gig.proof}</span>
                    <div className="gig-card-footer">
                      <strong>{gig.budget}</strong>
                      <Link className="gig-card-detail-link" href={guidedUrl}>{gig.firstGig ? 'Open guided gig' : 'View details'} <ArrowRight size={14} /></Link>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="marketplace-empty">
              <h2>No matching gigs</h2>
              <p>Verified-brand and escrow filters only show live verified/funded listings. The current marketplace entries are samples, so they don’t qualify.</p>
              <button type="button" onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
