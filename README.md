# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Database Setup

This project uses Drizzle ORM and a SQLite database. To get your database ready for the first time, run the following commands in your terminal, in order:

1. **Create the database tables:**
   ```bash
   npx drizzle-kit push:sqlite
   ```

2. **Seed the database with initial data:**
   ```bash
   npm run db:seed
   ```
