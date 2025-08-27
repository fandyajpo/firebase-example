import { auth } from "@/lib/firebase";
import { queryClient } from "@/lib/queryClient";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";

export const useLoginWithEmailPassword = () => {
  const mutationKey = ["LoginWithEmailPassword"];
  const mutationFn = async () => {
    return await signInWithEmailAndPassword(auth, "USER_EMAIL", "PASSWORD");
  };

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["CurrentUser"],
      });
    },
  });
};

export const useLogout = () => {
  const mutationKey = ["SignOut"];
  const mutationFn = async () => {
    return await signOut(auth);
  };

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["CurrentUser"],
      });
    },
  });
};

export const useOnAuthChange = () => {
  const queryKey = ["OnAuthChanged"];
  const queryFn = () =>
    new Promise<User | null>((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (u) => {
        resolve(u);
        unsubscribe();
      });
    });

  return useQuery<User | null>({
    queryKey,
    queryFn,
    staleTime: Infinity,
  });
};

export const useCurrentUser = () => {
  const { data: user } = useOnAuthChange();
  const queryKey = ["CurrentUser"];
  const queryFn = async (): Promise<User | null> => {
    return auth.currentUser;
  };

  return useQuery<User | null>({
    queryKey,
    queryFn,
    staleTime: Infinity,
    enabled: !!user,
  });
};
