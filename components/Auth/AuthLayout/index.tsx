type AuthLayoutProps = {
  children: React.ReactNode;
};

export const AuthLayout = ({
  children,
}: AuthLayoutProps) => {
  return (
    <main className="min-h-screen w-full flex justify-center items-center">
        <div className="w-full max-w-[450px] p-6 bg-white rounded-xl shadow-xl">
          {children}
        </div>
    </main>
  );
};
