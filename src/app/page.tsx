import Link from "next/link";
import SignOut from "@/components/SignOut";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Link href={"/login"}>Route to login</Link>
      <p>Welcome </p>
      <SignOut />
    </div>
  );
}
