import React from 'react'
import AuthenticatedNavbar from '@/components/global/AuthenticatedNavbar'
import { Outlet } from 'react-router'

const AuthenticatedLayout: React.FC = () => {
  return (
    <div>
      <AuthenticatedNavbar />
      <Outlet />
    </div>
  )
}

export default AuthenticatedLayout
