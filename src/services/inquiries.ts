/**
 * Inquiry service — the single integration point for contact, business and job-application forms.
 *
 * Frontend-only build: nothing leaves the browser. `submitInquiry` resolves with `{ mode: 'demo' }`
 * and discards the data. To go live, set VITE_API_URL and replace the body with a POST to the
 * backend / CMS / recruitment system; the form components need no changes.
 */
export type InquiryKind = 'contact' | 'business' | 'job-application'
export type InquiryResult = { mode: 'demo' } | { mode: 'sent'; reference: string }

export async function submitInquiry(kind: InquiryKind, data: FormData): Promise<InquiryResult> {
  void kind
  void data // intentionally unused: no personal data is read, stored or transmitted in the concept
  await new Promise((r) => setTimeout(r, 450))
  return { mode: 'demo' }
}
