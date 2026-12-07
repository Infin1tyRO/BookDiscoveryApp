import { Link } from 'react-router'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'

function NotFoundPage() {
  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">Pagina nu a fost gasita</Typography>
      <Typography>Adresa accesata nu exista.</Typography>
      <Button variant="contained" component={Link} to="/">
        Inapoi la cautare
      </Button>
    </Stack>
  )
}

export default NotFoundPage
