import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/admin/account')) {
    return NextResponse.next()
  }
  if(token) {
    return NextResponse.next()
  } else {
    return NextResponse.redirect(new URL('/admin/account/login', request.url))
  }
}

export const config = {
  matcher: [
    '/admin/:path*',
  ]
}