import { Link, Outlet } from 'react-router'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import MenuBookIcon from '@mui/icons-material/MenuBook'

function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar component="nav" aria-label="Navigare principala">
          <MenuBookIcon sx={{ mr: 1 }} />
          <Typography variant="h6" noWrap sx={{ flexGrow: 1, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
            Book Discovery
          </Typography>
          <Button color="inherit" size="small" component={Link} to="/">
            Cautare
          </Button>
          <Button color="inherit" size="small" component={Link} to="/my-books">
            Cartile mele
          </Button>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default Layout
