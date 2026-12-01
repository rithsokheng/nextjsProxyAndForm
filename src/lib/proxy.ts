import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

  console.log("========> Proxy Will Render Here <=========")

  const refreshToken  = request.cookies.get('refreshToken')?.value

  console.log("========> Refresh Token <=========", refreshToken)

  if(!refreshToken && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next();
}


// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/about/:path*', '/dashboard/:path*']
} 