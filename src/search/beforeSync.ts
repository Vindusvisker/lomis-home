import { BeforeSync, DocToSync } from '@payloadcms/plugin-search/types'

interface LexicalNode {
  type?: string
  text?: string
  children?: LexicalNode[]
  [key: string]: unknown
}

interface LexicalData {
  root?: LexicalNode
  [key: string]: unknown
}

interface BlockColumn {
  richText?: LexicalData
  [key: string]: unknown
}

interface LayoutBlock {
  blockType?: string
  columns?: BlockColumn[]
  richText?: LexicalData
  [key: string]: unknown
}

// Helper to extract text from Lexical JSON
function extractTextFromLexical(lexicalData: LexicalData | undefined): string {
  if (!lexicalData || !lexicalData.root) return ''

  const texts: string[] = []

  function traverse(node: LexicalNode | undefined) {
    if (!node) return

    // Extract text from text nodes
    if (node.type === 'text' && node.text) {
      texts.push(node.text)
    }

    // Extract from heading nodes
    if (node.type === 'heading' && node.children) {
      node.children.forEach(traverse)
    }

    // Extract from paragraph nodes
    if (node.type === 'paragraph' && node.children) {
      node.children.forEach(traverse)
    }

    // Traverse children if they exist
    if (node.children && Array.isArray(node.children)) {
      node.children.forEach(traverse)
    }
  }

  traverse(lexicalData.root)
  return texts.join(' ')
}

// Extract all text content from layout blocks
function extractContentFromBlocks(blocks: LayoutBlock[] | undefined): string {
  if (!blocks || !Array.isArray(blocks)) return ''

  const contentPieces: string[] = []

  blocks.forEach((block) => {
    if (!block) return

    switch (block.blockType) {
      case 'content':
        // Extract from Content block columns
        if (block.columns && Array.isArray(block.columns)) {
          block.columns.forEach((column) => {
            if (column.richText) {
              contentPieces.push(extractTextFromLexical(column.richText))
            }
          })
        }
        break

      case 'cta':
      case 'CallToAction':
        // Extract from CTA
        if (block.richText) {
          contentPieces.push(extractTextFromLexical(block.richText))
        }
        break

      // Add more block types as needed
    }
  })

  return contentPieces.filter(Boolean).join(' ')
}

export const beforeSyncWithSearch: BeforeSync = async ({ req, originalDoc, searchDoc }) => {
  const {
    doc: { relationTo: collection },
  } = searchDoc

  const { slug, id, categories, title, meta, layout, hero } = originalDoc

  // Extract content from layout blocks
  let extractedContent = ''
  if (layout) {
    extractedContent += extractContentFromBlocks(layout)
  }

  // Extract content from hero
  if (hero?.richText) {
    extractedContent += ' ' + extractTextFromLexical(hero.richText)
  }

  const modifiedDoc: DocToSync = {
    ...searchDoc,
    slug,
    content: extractedContent.trim(),
    meta: {
      ...meta,
      title: meta?.title || title,
      image: meta?.image?.id || meta?.image,
      description: meta?.description,
    },
    categories: [],
  }

  if (categories && Array.isArray(categories) && categories.length > 0) {
    const populatedCategories: { id: string | number; title: string }[] = []
    for (const category of categories) {
      if (!category) {
        continue
      }

      if (typeof category === 'object') {
        populatedCategories.push(category)
        continue
      }

      const doc = await req.payload.findByID({
        collection: 'categories',
        id: category,
        disableErrors: true,
        depth: 0,
        select: { title: true },
        req,
      })

      if (doc !== null) {
        populatedCategories.push(doc)
      } else {
        console.error(
          `Failed. Category not found when syncing collection '${collection}' with id: '${id}' to search.`,
        )
      }
    }

    modifiedDoc.categories = populatedCategories.map((each) => ({
      relationTo: 'categories',
      categoryID: String(each.id),
      title: each.title,
    }))
  }

  return modifiedDoc
}
