import { Search, SlidersHorizontal } from 'lucide-react'

export default function TaskFilters({ filters, onChange, categories }) {
  const set = (key) => (event) => onChange((current) => ({ ...current, [key]: event.target.value }))
  return <div className="filter-bar">
    <label className="search-box"><Search size={17} /><input aria-label="Search tasks" placeholder="Search your tasks…" value={filters.search} onChange={set('search')} /></label>
    <div className="filter-select"><SlidersHorizontal size={16} /><select aria-label="Filter by status" value={filters.status} onChange={set('status')}><option value="all">All statuses</option>{['pending', 'in-progress', 'completed', 'missed'].map((item) => <option key={item} value={item}>{item.replace('-', ' ')}</option>)}</select></div>
    <select className="filter-select plain-filter" aria-label="Filter by category" value={filters.category} onChange={set('category')}><option value="all">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
    <select className="filter-select plain-filter" aria-label="Sort tasks" value={filters.sort} onChange={set('sort')}><option value="date">Sort: date</option><option value="priority">Sort: priority</option></select>
  </div>
}