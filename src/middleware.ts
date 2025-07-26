
import { auth } from '@/auth';

export const runtime = 'nodejs';

export default auth;

export const config = {
  matcher: ['/admin/:path*'],
};
