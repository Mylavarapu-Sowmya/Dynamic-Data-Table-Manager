import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Column } from "../types";

const initialColumns: Column[] = [
  { key: "name", label: "Name", visible: true, sortable: true },
  { key: "email", label: "Email", visible: true, sortable: true },
  { key: "age", label: "Age", visible: true, sortable: true },
  { key: "role", label: "Role", visible: true, sortable: true },
];

const columnsSlice = createSlice({
  name: "columns",
  initialState: initialColumns,
  reducers: {
    toggleColumn(state, action: PayloadAction<string>) {
      const column = state.find(c => c.key === action.payload);
      if (column) column.visible = !column.visible;
    },
    addColumn(state, action: PayloadAction<Column>) {
      state.push(action.payload);
    },
    reorderColumns(state, action: PayloadAction<Column[]>) {
      return action.payload;
    },
    setColumns(state, action: PayloadAction<Column[]>) {
      return action.payload;
    },
  },
});

export const { toggleColumn, addColumn, reorderColumns, setColumns } = columnsSlice.actions;
export default columnsSlice.reducer;
