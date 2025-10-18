'use client';
import React, { useRef } from 'react';
import { Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { bulkUpdate } from '../store/tableSlice';
import { parseCsv, exportCsv } from '../lib/csv';
import { nanoid } from '@reduxjs/toolkit';

export default function ImportExport() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const rows = useSelector((s: RootState) => s.table.rows);
  const visibleCols = useSelector((s: RootState) => s.columns.filter(c => c.visible));

  const handleImport = async (file: File) => {
    try {
      const { data, errors } = await parseCsv(file);
      if (errors && errors.length) {
        alert('CSV parse errors: ' + errors.map(e => e.message || e).join(','));
        return;
      }
      const parsed = data.map((r: any) => ({ id: nanoid(), ...r }));
      dispatch(bulkUpdate(parsed)); // <-- use bulkUpdate instead of setRows
    } catch (e) {
      alert('Import failed: ' + String(e));
    }
  };

  const handleExport = () => {
    if (!visibleCols.length) {
      alert('No columns selected for export!');
      return;
    }
    exportCsv(rows, visibleCols.map(c => c.key));
  };

  return (
    <>
      <input
        type="file"
        accept=".csv"
        ref={inputRef}
        style={{ display: 'none' }}
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleImport(f);
        }}
      />
      <Button size="small" onClick={() => inputRef.current?.click()}>Import CSV</Button>
      <Button size="small" onClick={handleExport}>Export CSV</Button>
    </>
  );
}
