import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <SignUp
      fallbackRedirectUrl="/homepage"
      signInUrl="/sign-in"
    />
  );
}
