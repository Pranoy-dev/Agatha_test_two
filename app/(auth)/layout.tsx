export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh w-full bg-[#F5F2ED] flex items-center justify-center">
      {children}
    </div>
  );
}
