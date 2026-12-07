import { useState } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Rating from '@mui/material/Rating'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

const MAX_NOTE_LENGTH = 500

function NoteForm({ initialRating, initialNote, onSave }) {
  const [rating, setRating] = useState(initialRating)
  const [note, setNote] = useState(initialNote)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (note.length > MAX_NOTE_LENGTH) {
      setError(`Notitele pot avea cel mult ${MAX_NOTE_LENGTH} de caractere.`)
      return
    }

    setError('')
    onSave(rating || 0, note.trim())
    setSaved(true)
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate>
      <Typography component="legend" id="rating-label">
        Nota mea
      </Typography>
      <Rating
        name="rating"
        value={rating}
        onChange={(e, newValue) => {
          setRating(newValue)
          setSaved(false)
        }}
        aria-labelledby="rating-label"
      />
      <TextField
        label="Notite private"
        value={note}
        onChange={(e) => {
          setNote(e.target.value)
          setSaved(false)
        }}
        error={error !== ''}
        helperText={error || `${note.length}/${MAX_NOTE_LENGTH} caractere`}
        multiline
        minRows={3}
      />
      <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
        Salveaza
      </Button>
      {saved && <Alert severity="success">Nota si notitele au fost salvate.</Alert>}
    </Stack>
  )
}

export default NoteForm
