import type { FlagType } from "@/constants/flag-type.const";

export type Dex = {
  id: string;
  name: string;
  color: string;
};

export type Me = {
  username: string;
  fname: string;
  lname: string;
  avatar?: string;
};

export type Artifact = {
  id: string;
  name: string;
  image?: string;
  reference?: string;
  extra?: Record<string, string>;
  dex: Dex;
};
