"use client";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { PropsWithChildren, useEffect } from "react";
import { queryClient } from "@/lib/queryClient";
import { useOnAuthChange } from "@/feature/auth/query";

const OnAuthChanged = (props: PropsWithChildren) => {
  const { isPending } = useOnAuthChange();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      queryClient.setQueryData(["OnAuthChanged"], u);
    });
    return () => unsubscribe();
  }, []);

  if (isPending) return <p>Loading...</p>;

  return <>{props.children}</>;
};

export default OnAuthChanged;
