import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(req) {
  let res = NextResponse.next({
    request: { headers: req.headers },
  });

  let session = null;

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    
    if (supabaseUrl.startsWith('http')) {
      const supabase = createServerClient(
        supabaseUrl,
        supabaseKey,
        {
          cookies: {
            get(name) { return req.cookies.get(name)?.value; },
            set(name, value, options) {
              req.cookies.set({ name, value, ...options });
              res = NextResponse.next({ request: { headers: req.headers } });
              res.cookies.set({ name, value, ...options });
            },
            remove(name, options) {
              req.cookies.set({ name, value: '', ...options });
              res = NextResponse.next({ request: { headers: req.headers } });
              res.cookies.set({ name, value: '', ...options });
            },
          },
        }
      );
      
      const { data } = await supabase.auth.getSession();
      session = data.session;
    }
  } catch (err) {
    console.warn('Middleware auth check skipped due to invalid Supabase credentials.', err);
  }

  const protectedRoutes = ['/dashboard', '/upload', '/flashcards', '/summarizer', '/chatbot', '/placement'];
  const isProtectedRoute = protectedRoutes.some(route => req.nextUrl.pathname.startsWith(route));

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Redirect authenticated users away from login/signup
  if (session && (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/signup')) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return res;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
