"use client";
import { useLogout, useCurrentUser } from "@/feature/auth/query";
const SignOut = () => {
  const { data } = useCurrentUser();
  const { mutate, isPending } = useLogout();

  if (!data && !isPending) return;

  return (
    <button
      disabled={isPending}
      className="border p-2"
      type="button"
      onClick={() => mutate()}
    >
      {isPending ? (
        <div className="border-r w-5 h-5 border-white animate-spin rounded-full" />
      ) : (
        "Log Out"
      )}
    </button>
  );
};

export default SignOut;
