import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * Pages that open with a full-bleed photographic hero call `useOverlayHeader()` so the header
 * starts transparent with light text; every other page gets the solid header.
 */
const Ctx = createContext<{ overlay: boolean; setOverlay: (v: boolean) => void }>({
  overlay: false,
  setOverlay: () => {},
})

export function HeaderThemeProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState(false)
  return <Ctx.Provider value={{ overlay, setOverlay }}>{children}</Ctx.Provider>
}

export function useHeaderTheme() {
  return useContext(Ctx)
}

export function useOverlayHeader() {
  const { setOverlay } = useContext(Ctx)
  useEffect(() => {
    setOverlay(true)
    return () => setOverlay(false)
  }, [setOverlay])
}
