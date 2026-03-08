This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

**GitHub repository:** [Pranoy-dev/Agatha_test_two](https://github.com/Pranoy-dev/Agatha_test_two)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Test user (local only)

To create a test account you can use to sign in:

1. Add to `.env.local`: `ALLOW_SEED_TEST_USER=true`
2. With the dev server running, run: `curl -X POST http://localhost:3000/api/seed-test-user` (or open that URL in a tool that sends POST).
3. Sign in at [http://localhost:3000/sign-in](http://localhost:3000/sign-in) with:
   - **Email:** `test@example.com`
   - **Password:** `TestPassword123!`

Remove or set `ALLOW_SEED_TEST_USER=false` when you are done testing. If your Clerk instance restricts email domains, seeding may fail; in that case sign up manually at `/sign-up` with any allowed email and password.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
