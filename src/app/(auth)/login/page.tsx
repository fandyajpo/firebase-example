import LoginPassword from "@/components/LoginPassword";
import SignOut from "@/components/SignOut";
import CurrentUser from "@/components/CurrentUser";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <CurrentUser />

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <LoginPassword />
        </div>
      </main>
    </div>
  );
}
