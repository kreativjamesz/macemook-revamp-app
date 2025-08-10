import React from 'react'
import { ToggleTheme } from '@/components/toggle-theme'

const PublicNavbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold text-blue-600">Macemook</h1>
      </div>
      <div className="flex items-center gap-2">
        <ToggleTheme />
      </div>
    </nav>
  )
}

export default PublicNavbar
