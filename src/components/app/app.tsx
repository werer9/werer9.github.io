import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"

type AppProps = {
  children: React.ReactNode
}

export function App({ children }: AppProps) {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Navigation />
      {children}
    </ThemeProvider>
  )
}
