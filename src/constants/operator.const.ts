export const operator = {
  EQ: "eq",
  NEQ: "neq",
  GT: "gt",
  GTE: "gte",
  LT: "lt",
  LTE: "lte",
  LIKE: "like",
} as const;

export type Operator = (typeof operator)[keyof typeof operator];
