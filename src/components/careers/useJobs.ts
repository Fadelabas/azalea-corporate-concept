import { useEffect, useState } from 'react'
import { useI18n } from '@/lib/i18n'
import { getJobs, type Job } from '@/services/careers'

/** Loads the (demonstration) jobs through the careers service; `null` while loading. */
export function useJobs(): Job[] | null {
  const { lang } = useI18n()
  const [jobs, setJobs] = useState<Job[] | null>(null)
  useEffect(() => {
    let live = true
    getJobs(lang).then((j) => live && setJobs(j))
    return () => {
      live = false
    }
  }, [lang])
  return jobs
}
