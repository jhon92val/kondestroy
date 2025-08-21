
'use server';

import { z } from 'zod';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { getSession, sessionOptions } from '@/lib/session';
import { cookies } from 'next/headers';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    const { email, password } = z
      .object({
        email: z.string().email(),
        password: z.string().min(6),
      })
      .parse(Object.fromEntries(formData.entries()));

    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
        return 'Invalid credentials';
    }

    const passwordsMatch = await bcrypt.compare(password, user.hashedPassword);

    if (!passwordsMatch) {
        return 'Invalid credentials';
    }
    
    const session = await getSession();
    session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
    };
    
    // Save the session to a cookie
    cookies().set(sessionOptions.cookieName, await session.seal(), sessionOptions);

  } catch (error) {
    if (error instanceof z.ZodError) {
      return 'Invalid email or password format.';
    }
    console.error(error);
    return 'An unexpected error occurred.';
  }

  redirect('/admin');
}


export async function logout() {
    const session = await getSession();
    session.destroy();
    
    // Invalidate the cookie
    cookies().set(sessionOptions.cookieName, '', { expires: new Date(0) });

    redirect('/login');
}
