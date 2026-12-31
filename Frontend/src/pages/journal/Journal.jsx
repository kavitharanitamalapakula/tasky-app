import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAppData } from '../../context/AppDataContext'
import PageHeader from '../../components/layout/PageHeader'
import Button from '../../components/common/Button'
import ConfirmationDialog from '../../components/common/ConfirmationDialog'
import JournalForm from '../../components/journal/JournalForm'
import JournalList from '../../components/journal/JournalList'

export default function Journal() {
  const { journal, save, remove } = useAppData()
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const entries = useMemo(() => journal.filter((entry) => `${entry.title} ${entry.body} ${entry.mood}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.date.localeCompare(a.date)), [journal, search])
  async function deleteEntry() {
    try {
      await remove('journal', deleting.id)
      setDeleting(null)
      toast.success('Journal entry deleted.')
    } catch (error) {
      toast.error(error.message)
    }
  }
  return <>
    <PageHeader eyebrow="A SPACE JUST FOR YOU" title="Journal" description="A quiet place to notice the little things and make sense of your days." action={<Button onClick={() => { setEditing(null); setFormOpen(true) }}><Plus size={17} /> New entry</Button>} />
    <label className="search-box journal-search"><Search size={17} /><input aria-label="Search journal entries" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your reflections…" /></label>
    <div className="journal-count">{journal.length} {journal.length === 1 ? 'reflection' : 'reflections'} saved</div>
    <JournalList entries={entries} onEdit={(entry) => { setEditing(entry); setFormOpen(true) }} onDelete={setDeleting} />
    {formOpen && <JournalForm entry={editing} onClose={() => { setFormOpen(false); setEditing(null) }} onSave={(entry) => save('journal', entry)} />}
    {deleting && <ConfirmationDialog message={`“${deleting.title}” will be permanently removed.`} onCancel={() => setDeleting(null)} onConfirm={deleteEntry} />}
  </>
}