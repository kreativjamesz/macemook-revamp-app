import React from 'react'
import PublicNavbar from '@/components/global/PublicNavbar'
import PublicFooter from '@/components/global/PublicFooter'
import { Outlet } from 'react-router'

const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}

export default PublicLayout
