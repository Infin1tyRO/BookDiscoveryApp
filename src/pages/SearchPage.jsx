import { useSearchParams } from 'react-router'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Pagination from '@mui/material/Pagination'
import SearchForm from '../components/SearchForm'
import BookList from '../components/BookList'
import StatusMessage from '../components/StatusMessage'
import { useFetch } from '../hooks/useFetch'
import { buildSearchUrl, toSearchResult, SEARCH_TYPES, PAGE_SIZE } from '../api'

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const typeParam = searchParams.get('type')
  const type = SEARCH_TYPES.some((option) => option.value === typeParam) ? typeParam : 'title'
  const page = Number(searchParams.get('page')) || 1

  const url = query ? buildSearchUrl(query, type, page) : null
  const { data, loading, error } = useFetch(url, toSearchResult)

  const handleSearch = (text, newType) => {
    setSearchParams({ q: text, type: newType, page: 1 })
  }

  const handlePageChange = (e, newPage) => {
    setSearchParams({ q: query, type: type, page: newPage })
    window.scrollTo(0, 0)
  }

  const pageCount = data ? Math.min(Math.ceil(data.total / PAGE_SIZE), 100) : 0

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Cauta carti
      </Typography>
      <SearchForm
        key={query + type}
        initialQuery={query}
        initialType={type}
        onSearch={handleSearch}
      />
      {!query && (
        <StatusMessage empty emptyText="Cauta o carte dupa titlu, autor sau subiect." />
      )}
      <StatusMessage
        loading={loading}
        error={error}
        empty={query && data && data.books.length === 0}
        emptyText="Nu am gasit nicio carte pentru aceasta cautare."
      />
      {query && !loading && !error && data && data.books.length > 0 && (
        <>
          <Typography color="text.secondary">{data.total} rezultate</Typography>
          <BookList books={data.books} />
          {pageCount > 1 && (
            <Pagination
              count={pageCount}
              page={page}
              onChange={handlePageChange}
              color="primary"
              sx={{ alignSelf: 'center' }}
              aria-label="Paginare rezultate"
            />
          )}
        </>
      )}
    </Stack>
  )
}

export default SearchPage
