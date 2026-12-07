const BASE_URL = 'https://openlibrary.org'
const COVERS_URL = 'https://covers.openlibrary.org/b/id'

export const PAGE_SIZE = 12

export const SEARCH_TYPES = [
  { value: 'title', label: 'Titlu' },
  { value: 'author', label: 'Autor' },
  { value: 'subject', label: 'Subiect' },
]

export function buildSearchUrl(query, type, page) {
  const params = new URLSearchParams({
    [type]: query,
    page: page,
    limit: PAGE_SIZE,
    fields: 'key,title,author_name,first_publish_year,cover_i,edition_count',
  })
  return `${BASE_URL}/search.json?${params}`
}

export function buildWorkUrl(id) {
  return `${BASE_URL}/works/${id}.json`
}

export function buildEditionsUrl(id) {
  return `${BASE_URL}/works/${id}/editions.json?limit=10`
}

export function getCoverUrl(coverId, size) {
  if (!coverId) {
    return null
  }
  return `${COVERS_URL}/${coverId}-${size}.jpg`
}

export function toBook(doc) {
  return {
    id: doc.key.replace('/works/', ''),
    title: doc.title || 'Fara titlu',
    authors: doc.author_name || [],
    year: doc.first_publish_year || null,
    coverId: doc.cover_i || null,
    editionCount: doc.edition_count || 0,
  }
}

export function toSearchResult(data) {
  return {
    total: data.numFound || 0,
    books: data.docs.map(toBook),
  }
}

export function toWork(data) {
  let description = ''
  if (typeof data.description === 'string') {
    description = data.description
  } else if (data.description) {
    description = data.description.value
  }

  const covers = (data.covers || []).filter((cover) => cover > 0)

  return {
    title: data.title || 'Fara titlu',
    description: description,
    subjects: (data.subjects || []).slice(0, 10),
    coverId: covers.length > 0 ? covers[0] : null,
    firstPublished: data.first_publish_date || null,
  }
}

export function toEditions(data) {
  return {
    total: data.size || 0,
    editions: (data.entries || []).map((entry) => ({
      id: entry.key.replace('/books/', ''),
      title: entry.title || 'Fara titlu',
      publishers: entry.publishers || [],
      publishDate: entry.publish_date || null,
      pages: entry.number_of_pages || null,
    })),
  }
}
