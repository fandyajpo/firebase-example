"use client";
import { useCurrentUser } from "@/feature/auth/query";

const CurrentUser = () => {
  const { data } = useCurrentUser();
  return <p>Log in as {data?.email}</p>;
};

export default CurrentUser;
