import { useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Button from '@mui/material/Button'
import SearchIcon from '@mui/icons-material/Search'
import { SEARCH_TYPES } from '../api'

function SearchForm({ initialQuery, initialType, onSearch }) {
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState(initialType)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = query.trim()

    if (text.length < 2) {
      setError('Scrie cel putin 2 caractere.')
      return
    }

    setError('')
    onSearch(text, type)
  }

  return (
    <Stack
      component="form"
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      onSubmit={handleSubmit}
      noValidate
    >
      <TextField
        select
        label="Cauta dupa"
        value={type}
        onChange={(e) => setType(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        {SEARCH_TYPES.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Termen de cautare"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        error={error !== ''}
        helperText={error}
        fullWidth
      />
      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        sx={{ alignSelf: { sm: 'flex-start' }, height: 56 }}
      >
        Cauta
      </Button>
    </Stack>
  )
}

export default SearchForm
