import { Link } from 'react-router'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import BookCover from './BookCover'

function BookCard({ book, children }) {
  const authors = book.authors.length > 0 ? book.authors.join(', ') : 'Autor necunoscut'

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea component={Link} to={`/book/${book.id}`} state={{ book: book }} sx={{ flexGrow: 1 }}>
        <BookCover coverId={book.coverId} title={book.title} size="M" height={220} />
        <CardContent>
          <Typography variant="h6" component="h2">
            {book.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {authors}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {book.year ? `Prima aparitie: ${book.year}` : 'An necunoscut'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Editii: {book.editionCount}
          </Typography>
        </CardContent>
      </CardActionArea>
      {children && <CardActions>{children}</CardActions>}
    </Card>
  )
}

export default BookCard
