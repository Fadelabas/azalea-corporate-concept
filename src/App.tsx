import { lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { MotionConfig } from 'motion/react'
import { LanguageProvider } from '@/lib/i18n'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

// Home ships in the main bundle (first impression / LCP); every other page is split.
const About = lazy(() => import('@/pages/About'))
const Story = lazy(() => import('@/pages/Story'))
const Values = lazy(() => import('@/pages/Values'))
const Showrooms = lazy(() => import('@/pages/Showrooms'))
const Collections = lazy(() => import('@/pages/Collections'))
const CollectionDetail = lazy(() => import('@/pages/CollectionDetail'))
const Brands = lazy(() => import('@/pages/Brands'))
const Services = lazy(() => import('@/pages/Services'))
const Business = lazy(() => import('@/pages/Business'))
const Careers = lazy(() => import('@/pages/Careers'))
const CareerDetail = lazy(() => import('@/pages/CareerDetail'))
const News = lazy(() => import('@/pages/News'))
const Contact = lazy(() => import('@/pages/Contact'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="about/our-story" element={<Story />} />
              <Route path="about/vision-mission-values" element={<Values />} />
              <Route path="showrooms" element={<Showrooms />} />
              <Route path="collections" element={<Collections />} />
              <Route path="collections/:slug" element={<CollectionDetail />} />
              <Route path="brands" element={<Brands />} />
              <Route path="services" element={<Services />} />
              <Route path="business" element={<Business />} />
              <Route path="careers" element={<Careers />} />
              <Route path="careers/:slug" element={<CareerDetail />} />
              <Route path="news" element={<News />} />
              <Route path="contact" element={<Contact />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MotionConfig>
    </LanguageProvider>
  )
}
