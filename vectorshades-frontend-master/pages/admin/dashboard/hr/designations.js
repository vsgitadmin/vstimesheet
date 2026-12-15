import { useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import { ParentStore } from '../../../_app'
import {
  getDesignationsController, createDesignationController, updateDesignationController, deleteDesignationController
} from '../../../../src/Controllers/Designation'
import { refreshDesignations } from '../../../../src/Hooks/useDesignations'
import ConfirmationPopup from '../../../../src/Components/Popups/Hr/ConfirmationPopup'
import NoDataFound from '../../../../src/Components/NoDataFound/NoDataFound'
import styles from '../../../../styles/Designations.module.css'

const MANAGER_ROLES = ['HR', 'SA']
const errorMessage = (err, fallback) => err?.response?.data?.message || fallback

const Designations = () => {
  const { ParentState } = useContext(ParentStore)
  const canManage = MANAGER_ROLES.includes(ParentState?.auth?.role)

  const [designations, setDesignations] = useState([])
  const [loading, setLoading] = useState(true)
  const [newName, setNewName] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [toDelete, setToDelete] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = () => getDesignationsController()
    .then((res) => setDesignations(res?.data?.response?.data || []))
    .catch((err) => toast.error(errorMessage(err, 'Unable to load designations')))
    .finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  // Reload this table and the shared dropdown cache after any change.
  const afterChange = () => Promise.all([load(), refreshDesignations()])

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    setBusy(true)
    createDesignationController(newName.trim())
      .then(() => { toast.success('Designation added'); setNewName(''); return afterChange() })
      .catch((err) => toast.error(errorMessage(err, 'Unable to add designation')))
      .finally(() => setBusy(false))
  }

  const startEdit = (d) => { setEditingId(d._id); setEditName(d.name) }
  const cancelEdit = () => { setEditingId(null); setEditName('') }

  const saveEdit = () => {
    if (!editName.trim()) return
    setBusy(true)
    updateDesignationController(editingId, editName.trim())
      .then((res) => {
        const count = res?.data?.response?.data?.employeesUpdated || 0
        toast.success(count ? `Designation renamed; ${count} employee(s) updated` : 'Designation updated')
        cancelEdit()
        return afterChange()
      })
      .catch((err) => toast.error(errorMessage(err, 'Unable to update designation')))
      .finally(() => setBusy(false))
  }

  const confirmDelete = () => {
    const target = toDelete
    setToDelete(null)
    if (!target) return
    setBusy(true)
    deleteDesignationController(target._id)
      .then(() => { toast.success('Designation deleted'); return afterChange() })
      .catch((err) => toast.error(errorMessage(err, 'Unable to delete designation')))
      .finally(() => setBusy(false))
  }

  const filtered = designations.filter((d) => d.name.toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <div className="container">
      <ConfirmationPopup
        confirmPopupOpen={!!toDelete}
        setConfirmPopupOpen={(open) => { if (!open) setToDelete(null) }}
        action={confirmDelete}
        title='Delete designation?'
        text={toDelete ? `"${toDelete.name}" will be removed from the designation list.` : ''}
      />

      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>Designations</h1>
          <p className='mt_1 grey'>Roles shown in the employee designation dropdown</p>
        </div>
        {canManage &&
          <form className={styles.add_form} onSubmit={handleAdd}>
            <input placeholder='New designation' value={newName} maxLength={100} onChange={(e) => setNewName(e.target.value)} />
            <button className={styles.btn} type='submit' disabled={busy || !newName.trim()}>Add</button>
          </form>}
      </div>

      <input className={styles.search} placeholder='Search designations' value={search} onChange={(e) => setSearch(e.target.value)} />
      {!loading && <p className={styles.count}>{filtered.length} of {designations.length}</p>}

      {!loading && filtered.length === 0 && <NoDataFound />}

      {filtered.length > 0 &&
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Designation</th>
              {canManage && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((d) => (
              <tr key={d._id}>
                <td>
                  {editingId === d._id
                    ? <input
                        className={styles.row_input}
                        value={editName}
                        maxLength={100}
                        autoFocus
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit() }}
                      />
                    : d.name}
                </td>
                {canManage &&
                  <td>
                    {editingId === d._id
                      ? <>
                          <button className={styles.icon_btn} title='Save' disabled={busy} onClick={saveEdit}><CheckIcon fontSize='small' /></button>
                          <button className={styles.icon_btn} title='Cancel' onClick={cancelEdit}><CloseIcon fontSize='small' /></button>
                        </>
                      : <>
                          <button className={styles.icon_btn} title='Edit' disabled={busy} onClick={() => startEdit(d)}><EditOutlinedIcon fontSize='small' /></button>
                          <button className={`${styles.icon_btn} ${styles.icon_btn_danger}`} title='Delete' disabled={busy} onClick={() => setToDelete(d)}><DeleteOutlineIcon fontSize='small' /></button>
                        </>}
                  </td>}
              </tr>
            ))}
          </tbody>
        </table>}
    </div>
  )
}

export default Designations
