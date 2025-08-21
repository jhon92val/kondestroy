
import { getIronSession, type IronSession, type IronSessionData } from 'iron-session';
import { cookies } from 'next/headers';

// Define the shape of the session data
export interface SessionData extends IronSessionData {
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export const sessionOptions = {
  password: process.env.SESSION_SECRET as string,
  cookieName: 'konde-portfolio-session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};

export async function getSession(): Promise<IronSession<SessionData>> {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);
  return session;
}
