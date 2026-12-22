import UserLoginForm from "@/components/auth/UserLoginForm";

const UserAuth = () => {
  return (
    <main className="flex-grow flex items-center justify-center bg-background py-12 px-4">
      <div className="w-full max-w-md">
        <UserLoginForm />
      </div>
    </main>
  );
};

export default UserAuth;
