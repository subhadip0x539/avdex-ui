import type { Action } from "@/store";
import type { Dex } from "@/types/domain";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";

export interface State {
  dexs: Record<string, Dex>;
}

const initialState: State = {
  dexs: {},
};

export const slice = createSlice({
  name: "reference",
  initialState,
  reducers: {
    setDexs(state, action: PayloadAction<Action<State["dexs"]>>) {
      const payload = action.payload;
      if (typeof payload === "function") {
        state.dexs = payload(state.dexs);
      } else {
        state.dexs = payload;
      }
    },
  },
});

export const actions = slice.actions;

export const reducer = slice.reducer;

export const selectors = {
  selectDexs: (state: { reference: State }) => state.reference.dexs,
};

export const useReferenceSelector = () => {
  const dexs = useSelector(selectors.selectDexs);

  return {
    dexs,
  };
};

export const useReferenceActions = () => {
  const dispatch = useDispatch();

  return {
    setDexs: (value: Action<State["dexs"]>) => dispatch(actions.setDexs(value)),
    resetDexs: () => dispatch(actions.setDexs(initialState.dexs)),
  };
};

export const useReferenceStore = () => {
  const selectors = useReferenceSelector();
  const actions = useReferenceActions();

  return {
    ...selectors,
    actions,
  };
};
