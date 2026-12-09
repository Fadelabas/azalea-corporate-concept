/**
 * Careers service — the integration seam for a future ATS / recruitment API.
 *
 * Frontend-only build: reads the local demonstration content (src/content/careers.ts), asynchronously,
 * so pages already handle loading. To go live, replace the bodies with fetches to the recruitment system
 * (e.g. `fetch(`${import.meta.env.VITE_API_URL}/jobs?lang=${lang}`)`) returning the same `Job` shape.
 * All jobs returned here are DEMONSTRATION data, never real vacancies.
 */
import { jobs, type Job } from '@/content/careers'
import type { Lang } from '@/lib/i18n'

export type { Job }

export async function getJobs(lang: Lang): Promise<Job[]> {
  return jobs[lang]
}

export async function getJob(lang: Lang, slug: string): Promise<Job | null> {
  return jobs[lang].find((j) => j.slug === slug) ?? null
}
