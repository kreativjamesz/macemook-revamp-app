import React from 'react'
import { ToggleTheme } from '@/components/toggle-theme'

const AuthenticatedNavbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-between p-4">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold text-blue-600">Facebook</h1>
      </div>
      <div className="flex items-center gap-2">
        <ToggleTheme />
      </div>
    </nav>
  )
}

export default AuthenticatedNavbar
