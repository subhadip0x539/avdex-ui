import type { Operator } from "@/constants/operator.const";
import type { Order } from "@/constants/order.const";

export type Option = {
  code: string;
  name: string;
};

export type Filter = {
  field: string;
  operator: Operator;
  values: unknown[];
};

export type Sort = {
  by: string;
  order: Order;
};

export type Ctrl = Partial<{
  search: {
    name: string;
    value: string;
  };
}>;
