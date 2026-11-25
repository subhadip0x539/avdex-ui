export const order = {
  ASC: "ASC",
  DESC: "DESC",
} as const;

export type Order = (typeof order)[keyof typeof order];
