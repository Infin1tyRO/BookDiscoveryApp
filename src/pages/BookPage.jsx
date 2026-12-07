import { useParams } from 'react-router'
import Typography from '@mui/material/Typography'

function BookPage() {
  const { id } = useParams()

  return <Typography variant="h4" component="h1">Carte {id}</Typography>
}

export default BookPage
