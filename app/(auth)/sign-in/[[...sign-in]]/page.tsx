import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      fallbackRedirectUrl="/homepage"
      signUpUrl="/sign-up"
    />
  );
}
