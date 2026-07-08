import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { House, Info } from "lucide-react"

type AppProps = {
  children: React.ReactNode
}

export function App({ children }: AppProps) {
  const navItems = [
    { to: '/', label: 'Home', Icon: House },
    { to: '/about', label: 'About', Icon: Info },
  ]

  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Navigation items={navItems} />
        <div className="pt-14">
          {children}
        </div>
      </ThemeProvider>
    </>
  )
}
