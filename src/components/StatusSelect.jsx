import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import { useLibrary } from '../context/LibraryContext'
import { STATUSES } from '../library'

function StatusSelect({ book }) {
  const { dispatch, getItem } = useLibrary()
  const item = getItem(book.id)

  const handleChange = (e) => {
    if (e.target.value === '') {
      dispatch({ type: 'REMOVE', id: book.id })
    } else {
      dispatch({ type: 'SET_STATUS', book: book, status: e.target.value })
    }
  }

  return (
    <TextField
      select
      size="small"
      label="Lista mea"
      value={item ? item.status : ''}
      onChange={handleChange}
      fullWidth
      sx={{ maxWidth: 300 }}
    >
      <MenuItem value="">Nicio lista</MenuItem>
      {STATUSES.map((status) => (
        <MenuItem key={status.value} value={status.value}>
          {status.label}
        </MenuItem>
      ))}
    </TextField>
  )
}

export default StatusSelect
