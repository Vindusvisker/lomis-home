import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo = (props: Props) => {
  const { loading: loadingFromProps, priority: priorityFromProps, className } = props

  const loading = loadingFromProps || 'lazy'
  const priority = priorityFromProps || 'low'

  return (
    <>
      {/* Light mode - original black logo */}
      <img
        alt="Nett-stillaset Logo"
        width={250}
        height={50}
        loading={loading}
        fetchPriority={priority}
        decoding="async"
        className={clsx('w-auto h-[40px] dark:hidden', className)}
        src="/logo.svg"
      />
      {/* Dark mode - white logo */}
      <img
        alt="Nett-stillaset Logo"
        width={250}
        height={50}
        loading={loading}
        fetchPriority={priority}
        decoding="async"
        className={clsx('w-auto h-[40px] hidden dark:block', className)}
        src="/logo.svg"
        style={{ filter: 'brightness(0) invert(1)' }}
      />
    </>
  )
}
