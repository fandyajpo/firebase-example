"use client";
import { useLoginWithEmailPassword } from "@/feature/auth/query";
const LoginGoogle = () => {
  const { mutate, isPending } = useLoginWithEmailPassword();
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
        "Login"
      )}
    </button>
  );
};

export default LoginGoogle;
