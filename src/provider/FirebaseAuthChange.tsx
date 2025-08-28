"use client";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { PropsWithChildren, useEffect } from "react";
import { queryClient } from "@/lib/queryClient";
import { useOnAuthChange } from "@/feature/auth/query";
import { useSelectedLayoutSegment, useRouter } from "next/navigation";

const OnAuthChanged = (props: PropsWithChildren) => {
  const router = useRouter();
  const { isPending } = useOnAuthChange();
  const segment = useSelectedLayoutSegment();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      queryClient.setQueryData(["OnAuthChanged"], user);
      if (!user && segment !== "(auth)") {
        router.replace("/login");
      }
      if (user != null && segment === "(auth)") {
        router.replace("/");
      }
    });
    return () => unsubscribe();
  }, [segment]);

  if (isPending) return <p>Loading...</p>;

  return <>{props.children}</>;
};

export default OnAuthChanged;
