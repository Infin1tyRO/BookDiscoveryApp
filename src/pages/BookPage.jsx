import { useParams, useLocation, useNavigate } from 'react-router'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import BookCover from '../components/BookCover'
import StatusMessage from '../components/StatusMessage'
import StatusSelect from '../components/StatusSelect'
import NoteForm from '../components/NoteForm'
import { useLibrary } from '../context/LibraryContext'
import { useFetch } from '../hooks/useFetch'
import { buildWorkUrl, buildEditionsUrl, toWork, toEditions } from '../api'

function BookPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { getItem, dispatch } = useLibrary()
  const savedItem = getItem(id)
  const bookFromList = location.state ? location.state.book : null
  const knownBook = bookFromList || (savedItem ? savedItem.book : null)

  const work = useFetch(buildWorkUrl(id), toWork)
  const editions = useFetch(buildEditionsUrl(id), toEditions)

  if (work.error) {
    return <StatusMessage error={work.error} />
  }

  if (work.loading || !work.data) {
    return <StatusMessage loading />
  }

  const book = work.data
  const authors = knownBook && knownBook.authors.length > 0
    ? knownBook.authors.join(', ')
    : 'Autor necunoscut'
  const year = knownBook && knownBook.year ? knownBook.year : book.firstPublished
  const bookModel = knownBook || {
    id: id,
    title: book.title,
    authors: [],
    year: null,
    coverId: book.coverId,
    editionCount: editions.data ? editions.data.total : 0,
  }

  return (
    <Stack spacing={3}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ alignSelf: 'flex-start' }}>
        Inapoi
      </Button>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <BookCover coverId={book.coverId} title={book.title} size="L" height={400} />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            <Typography variant="h4" component="h1">
              {book.title}
            </Typography>
            <Typography variant="h6" color="text.secondary">
              {authors}
            </Typography>
            <Typography>
              {year ? `Prima aparitie: ${year}` : 'An necunoscut'}
            </Typography>
            <Typography>
              {book.description || 'Nu exista o descriere pentru aceasta carte.'}
            </Typography>
            <StatusSelect book={bookModel} />
            {savedItem ? (
              <NoteForm
                initialRating={savedItem.rating}
                initialNote={savedItem.note}
                onSave={(rating, note) => dispatch({ type: 'SET_REVIEW', id: id, rating: rating, note: note })}
              />
            ) : (
              <Typography color="text.secondary">
                Adauga cartea intr-o lista ca sa ii poti da o nota si sa scrii notite.
              </Typography>
            )}
            {book.subjects.length > 0 && (
              <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
                {book.subjects.map((subject) => (
                  <Chip key={subject} label={subject} />
                ))}
              </Stack>
            )}
          </Stack>
        </Grid>
      </Grid>
      <Typography variant="h5" component="h2">
        Editii
      </Typography>
      <StatusMessage
        loading={editions.loading}
        error={editions.error}
        empty={editions.data && editions.data.editions.length === 0}
        emptyText="Nu exista informatii despre editii."
      />
      {editions.data && editions.data.editions.length > 0 && (
        <>
          <Typography color="text.secondary">
            Sunt afisate {editions.data.editions.length} din {editions.data.total} editii.
          </Typography>
          <List>
            {editions.data.editions.map((edition) => (
              <ListItem key={edition.id} divider>
                <ListItemText
                  primary={edition.title}
                  secondary={[
                    edition.publishDate || 'Data necunoscuta',
                    edition.publishers.length > 0 ? edition.publishers.join(', ') : 'Editura necunoscuta',
                    edition.pages ? `${edition.pages} pagini` : 'Numar de pagini necunoscut',
                  ].join(' | ')}
                />
              </ListItem>
            ))}
          </List>
        </>
      )}
    </Stack>
  )
}

export default BookPage
