import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('hello', 'routes/hello.tsx'),
  route('auth', 'routes/auth/layouts.tsx', [
    route('register', 'routes/auth/register/register.tsx'),
    route('login', 'routes/auth/login/login.tsx'),
    route('forgot-password', 'routes/auth/forgot-password/forgot-password.tsx'),
  ]),
] satisfies RouteConfig
