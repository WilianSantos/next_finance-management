import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const segments = pathname.split('/')
  const id = segments[1]
  const accessToken = request.cookies.get('access_token')?.value
  const isAuthenticated = !!accessToken

  const isPublicRoute =
    pathname.endsWith('/login') || pathname.endsWith('/cadastro')
  const isPrivateRoute =
    pathname.includes('/dashboard') ||
    pathname.includes('/transacoes') ||
    pathname.includes('/dividas') ||
    pathname.includes('/perfil')

  if (isPrivateRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL(`/${id}/login`, request.url))
  }

  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(`/${id}/dashboard`, request.url))
  }

  return NextResponse.next()
}
