import Box from '@mui/material/Box'
import ImageNotSupportedIcon from '@mui/icons-material/ImageNotSupported'
import { getCoverUrl } from '../api'

function BookCover({ coverId, title, size, height }) {
  const url = getCoverUrl(coverId, size)

  if (!url) {
    return (
      <Box
        role="img"
        aria-label={`Fara coperta pentru ${title}`}
        sx={{
          height: height,
          bgcolor: 'grey.200',
          color: 'grey.500',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ImageNotSupportedIcon fontSize="large" />
      </Box>
    )
  }

  return (
    <Box
      component="img"
      src={url}
      alt={`Coperta cartii ${title}`}
      sx={{ height: height, width: '100%', objectFit: 'contain', bgcolor: 'grey.100' }}
    />
  )
}

export default BookCover
