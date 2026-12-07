import Grid from '@mui/material/Grid'
import BookCard from './BookCard'
import StatusSelect from './StatusSelect'

function BookList({ books }) {
  return (
    <Grid container spacing={3}>
      {books.map((book) => (
        <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <BookCard book={book}>
            <StatusSelect book={book} />
          </BookCard>
        </Grid>
      ))}
    </Grid>
  )
}

export default BookList
