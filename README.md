
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Database Setup

This project uses Firestore. To get your database ready for the first time, you first need to set up Application Default Credentials for the seeding script.

1. **Authenticate with gcloud:**
    ```bash
    gcloud auth application-default login
    ```

2. **Seed the database with initial data:**
    ```bash
    npm run firebase:seed
    ```
