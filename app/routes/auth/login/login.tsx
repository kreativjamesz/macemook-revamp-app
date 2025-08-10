import type { Route } from './+types/login'
import LoginCard from '~/components/auth/login-card'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Login' }, { name: 'description', content: 'Login' }]
}

const login = () => {
  return (
    <div className="flex min-h-auth items-center justify-center p-4">
      <LoginCard />
    </div>
  )
}

export default login
