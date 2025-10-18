import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { searchStaticPages } from '@/search/staticPages'

// Simple fuzzy search score calculator
function fuzzyScore(text: string, query: string): number {
  const textLower = text.toLowerCase()
  const queryLower = query.toLowerCase()

  // Exact match gets highest score
  if (textLower === queryLower) return 100

  // Starts with query gets high score
  if (textLower.startsWith(queryLower)) return 90

  // Contains exact query gets good score
  if (textLower.includes(queryLower)) return 80

  // Word boundary match (query matches start of a word)
  const words = textLower.split(/\s+/)
  if (words.some(word => word.startsWith(queryLower))) return 70

  // Character-by-character fuzzy match
  let score = 0
  let queryIndex = 0
  for (let i = 0; i < textLower.length && queryIndex < queryLower.length; i++) {
    if (textLower[i] === queryLower[queryIndex]) {
      score += 10
      queryIndex++
    }
  }

  // If we matched all query characters, give partial score
  if (queryIndex === queryLower.length) {
    return Math.min(60, score)
  }

  return 0
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')
  const limit = parseInt(searchParams.get('limit') || '10')

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ docs: [] })
  }

  try {
    const payload = await getPayload({ config: configPromise })

    // Get all docs from search collection (we'll filter and score client-side for fuzzy matching)
    const allPayloadResults = await payload.find({
      collection: 'search',
      depth: 1,
      limit: 100, // Get more results for fuzzy filtering
      select: {
        title: true,
        slug: true,
        content: true,
        'meta.description': true,
        'meta.title': true,
      },
      pagination: false,
    })

    // Score and filter Payload results
    const scoredPayloadResults = allPayloadResults.docs
      .map((doc) => {
        const titleScore = fuzzyScore(doc.title || '', query)
        const metaTitleScore = fuzzyScore(doc.meta?.title || '', query)
        const descScore = fuzzyScore(doc.meta?.description || '', query)
        const slugScore = fuzzyScore(doc.slug || '', query)
        const contentScore = fuzzyScore(doc.content || '', query) * 0.7 // Lower weight for content matches

        const maxScore = Math.max(titleScore, metaTitleScore, descScore, slugScore, contentScore)

        return {
          ...doc,
          score: maxScore,
        }
      })
      .filter((doc) => doc.score > 0) // Only include results with some match
      .sort((a, b) => b.score - a.score) // Sort by score descending

    // Search static pages with fuzzy matching
    const staticResults = searchStaticPages(query)

    // Format static results
    const formattedStaticResults = staticResults.map((page) => ({
      id: page.slug || 'home',
      title: page.title,
      slug: page.slug,
      doc: {
        relationTo: 'static',
      },
    }))

    // Combine results - static pages first, then payload results
    const combinedResults = [
      ...formattedStaticResults,
      ...scoredPayloadResults.map(({ score: _score, ...doc }) => doc),
    ]

    // Limit total results
    const limitedResults = combinedResults.slice(0, limit)

    return NextResponse.json({ docs: limitedResults })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json({ docs: [], error: 'Search failed' }, { status: 500 })
  }
}
