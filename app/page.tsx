import { SettingsProvider } from "@/components/settings-provider"
import { Sidebar } from "@/components/cv/sidebar"
import { MainContent } from "@/components/cv/main-content"

export default function Page() {
  return (
    <SettingsProvider>
      <div className="mx-auto min-h-screen max-w-6xl px-6 md:px-12 lg:flex lg:gap-4">
        <Sidebar />
        <MainContent />
      </div>
    </SettingsProvider>
  )
}
