'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useDebounce } from '@/utilities/useDebounce'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { VisuallyHidden } from '@/components/ui/visually-hidden'
import { FileText } from 'lucide-react'
import { Loader } from '@/components/ui/loader'

interface SearchResult {
  id: string | number
  title: string
  slug: string
  doc: {
    relationTo: string
  }
}

interface CommandMenuProps {
  onOpen?: () => void
  externalOpen?: boolean
  onExternalOpenChange?: (open: boolean) => void
}

export function CommandMenu({ onOpen, externalOpen, onExternalOpenChange }: CommandMenuProps = {}) {
  const [internalOpen, setInternalOpen] = React.useState(false)

  // Use external control if provided, otherwise use internal state
  const open = externalOpen !== undefined ? externalOpen : internalOpen
  const setOpen = onExternalOpenChange || setInternalOpen
  const [query, setQuery] = React.useState('')
  const [results, setResults] = React.useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const router = useRouter()
  const debouncedQuery = useDebounce(query, 300)

  // Cmd+K / Ctrl+K to open
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(!open)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [open, setOpen])

  // Search when query changes
  React.useEffect(() => {
    const searchContent = async () => {
      if (!debouncedQuery) {
        setResults([])
        return
      }

      setIsLoading(true)
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(debouncedQuery)}&limit=10`,
        )
        const data = await response.json()
        setResults(data.docs || [])
      } catch (error) {
        console.error('Search error:', error)
        setResults([])
      } finally {
        setIsLoading(false)
      }
    }

    searchContent()
  }, [debouncedQuery])

  const handleSelect = (result: SearchResult) => {
    setOpen(false)
    setQuery('')

    const docType = result.doc?.relationTo

    // Navigate based on the collection type
    if (docType === 'posts') {
      router.push(`/posts/${result.slug}`)
    } else {
      // For pages and static pages, navigate to the slug directly
      router.push(`/${result.slug}`)
    }
  }

  const handleOpen = () => {
    if (onOpen) {
      // Close mobile menu first, then open search dialog after animation completes
      onOpen()
      setTimeout(() => {
        setOpen(true)
      }, 300)
    } else {
      // Desktop: open immediately
      setOpen(true)
    }
  }

  return (
    <>
      {/* Only show trigger buttons if not externally controlled */}
      {externalOpen === undefined && (
        <>
          {/* Trigger button for mobile/desktop */}
          <button
            onClick={handleOpen}
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted/50 rounded-md border border-border hover:bg-muted transition-colors"
            aria-label="Søk"
          >
            <span className="text-sm">Søk...</span>
            <div className="flex items-center gap-1">
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </button>

          {/* Mobile search button - icon only */}
          <button
            onClick={handleOpen}
            className="lg:hidden flex items-center px-2 py-2"
            aria-label="Søk"
          >
            <span className="text-sm text-muted-foreground">Søk...</span>
          </button>
        </>
      )}

      <CommandDialog open={open} onOpenChange={setOpen}>
        <VisuallyHidden>
          <DialogTitle>Søk</DialogTitle>
          <DialogDescription>Søk etter artikler, sider og innhold på nettstedet</DialogDescription>
        </VisuallyHidden>
        <CommandInput
          placeholder="Søk etter sider og artikler..."
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader />
            </div>
          ) : (
            <>
              <CommandEmpty>
                {query ? 'Ingen resultater funnet.' : 'Skriv for å søke'}
              </CommandEmpty>

              {!query && results.length === 0 && (
            <>
              <CommandGroup heading="Populære sider">
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/services')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Tjenester</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/services/webdesign')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Nettdesign</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/contact')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Kontakt</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/references')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Referanser</span>
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading="Hjelp & Support">
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/help/faq')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>FAQ</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/help/support')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Support</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    router.push('/help/documentation')
                  }}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Dokumentasjon</span>
                </CommandItem>
              </CommandGroup>
            </>
          )}

              {results.length > 0 && (
                <CommandGroup heading="Resultater">
                  {results.map((result) => {
                    const docType = result.doc?.relationTo || 'static'
                    return (
                      <CommandItem
                        key={`${docType}-${result.id}`}
                        value={result.title}
                        onSelect={() => handleSelect(result)}
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        <div className="flex flex-col">
                          <span>{result.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {docType === 'posts' ? 'Artikkel' : 'Side'}
                          </span>
                        </div>
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              )}
            </>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
