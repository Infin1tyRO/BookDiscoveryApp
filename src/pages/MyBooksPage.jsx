import { useState } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Grid from '@mui/material/Grid'
import Rating from '@mui/material/Rating'
import BookCard from '../components/BookCard'
import StatusSelect from '../components/StatusSelect'
import StatusMessage from '../components/StatusMessage'
import { useLibrary } from '../context/LibraryContext'
import { STATUSES } from '../library'

function MyBooksPage() {
  const { items } = useLibrary()
  const [filter, setFilter] = useState('all')

  const visibleItems = filter === 'all' ? items : items.filter((item) => item.status === filter)

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Cartile mele
      </Typography>
      <Tabs
        value={filter}
        onChange={(e, newValue) => setFilter(newValue)}
        variant="scrollable"
        aria-label="Filtreaza dupa status"
      >
        <Tab value="all" label={`Toate (${items.length})`} />
        {STATUSES.map((status) => (
          <Tab
            key={status.value}
            value={status.value}
            label={`${status.label} (${items.filter((item) => item.status === status.value).length})`}
          />
        ))}
      </Tabs>
      <StatusMessage
        empty={visibleItems.length === 0}
        emptyText="Nu ai nicio carte aici. Cauta carti si adauga-le in lista ta."
      />
      <Grid container spacing={3}>
        {visibleItems.map((item) => (
          <Grid key={item.book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <BookCard book={item.book}>
              <Stack spacing={1} sx={{ width: '100%' }}>
                <Rating value={item.rating} readOnly size="small" aria-label={`Nota ${item.rating} din 5`} />
                <StatusSelect book={item.book} />
              </Stack>
            </BookCard>
          </Grid>
        ))}
      </Grid>
    </Stack>
  )
}

export default MyBooksPage
