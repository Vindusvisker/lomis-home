import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

import type { Header, Post } from '@/payload-types'

export type NavPost = Pick<Post, 'id' | 'title' | 'slug' | 'heroImage' | 'meta'>

export async function Header() {
  const headerData: Header = await getCachedGlobal('header', 1)()
  const payload = await getPayload({ config: configPromise })

  // Get the Projects category
  const projectsCategory = await payload.find({
    collection: 'categories',
    where: {
      slug: {
        equals: 'projects',
      },
    },
    limit: 1,
  })

  const projectsCategoryId = projectsCategory.docs[0]?.id

  // Fetch recent projects (posts with Projects category)
  const projects = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 3,
    where: projectsCategoryId
      ? {
          categories: {
            contains: projectsCategoryId,
          },
        }
      : {},
    select: {
      title: true,
      slug: true,
      heroImage: true,
      meta: true,
    },
  })

  // Fetch recent blog posts (posts without Projects category)
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 3,
    where: projectsCategoryId
      ? {
          categories: {
            not_in: [projectsCategoryId],
          },
        }
      : {},
    select: {
      title: true,
      slug: true,
      heroImage: true,
      meta: true,
    },
  })

  return <HeaderClient data={headerData} posts={posts.docs} projects={projects.docs} />
}
