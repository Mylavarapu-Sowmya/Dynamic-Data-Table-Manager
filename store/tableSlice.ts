import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";

export type Row = {
  id: string;
  name: string;
  email: string;
  age?: number;
  role: string;
  [key: string]: any;
};

type TableState = { rows: Row[] };

const initialState: TableState = {
  rows: [
    { id: nanoid(), name: "Alice", email: "alice@example.com", age: 25, role: "Developer" },
    { id: nanoid(), name: "Bob", email: "bob@example.com", age: 30, role: "Designer" },
  ],
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    addRow(state, action: PayloadAction<Row>) {
      state.rows.unshift(action.payload);
    },
    updateRow(state, action: PayloadAction<{ id: string; changes: Partial<Row> }>) {
      const idx = state.rows.findIndex(r => r.id === action.payload.id);
      if (idx >= 0) state.rows[idx] = { ...state.rows[idx], ...action.payload.changes };
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.rows = state.rows.filter(r => r.id !== action.payload);
    },
    bulkUpdate(state, action: PayloadAction<Row[]>) {
      state.rows = action.payload;
    },
  },
});

export const { addRow, updateRow, deleteRow, bulkUpdate } = tableSlice.actions;
export default tableSlice.reducer;
