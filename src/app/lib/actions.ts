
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
        email: z.string().email({ message: "Please enter a valid email." }),
        password: z.string().min(1, { message: "Password is required." }),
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
    
    await session.save();

  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.flatten().fieldErrors.email?.[0] ?? error.flatten().fieldErrors.password?.[0] ?? 'Invalid fields.';
    }
    console.error(error);
    return 'An unexpected error occurred.';
  }

  redirect('/admin');
}


export async function logout() {
    const session = await getSession();
    session.destroy();
    redirect('/login');
}
