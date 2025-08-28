"use server";

import { redirect as r } from "next/navigation";

export const redirect = async (url: string) => {
  return r(url);
};
