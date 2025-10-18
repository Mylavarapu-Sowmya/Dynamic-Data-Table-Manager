'use client';
import React, { useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  TablePagination, TextField, Stack, Button, IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addRow, deleteRow, bulkUpdate } from '../store/tableSlice';
import { nanoid } from '@reduxjs/toolkit';

export default function DataTable() {
  const dispatch = useDispatch();
  const tableRows = useSelector((state: RootState) => state.table.rows);

  const [editedRows, setEditedRows] = useState<{ [id: string]: any }>({});
  const [newRow, setNewRow] = useState<Partial<any> | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const rowsPerPage = 10;

  const columns = ['name', 'email', 'age', 'role'];

  // Merge the newRow at the top for display and pagination
  const rowsToDisplay = newRow ? [newRow, ...tableRows] : tableRows;
  const paginatedRows = rowsToDisplay.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage);

  // Track cell edits
  const handleCellChange = (id: string, key: string, value: any) => {
    setEditedRows(prev => ({ ...prev, [id]: { ...prev[id], [key]: value } }));
  };

  // Delete a row
  const handleDeleteRow = (id: string) => {
    if (confirm('Are you sure you want to delete this row?')) {
      dispatch(deleteRow(id));
      const updatedEdits = { ...editedRows };
      delete updatedEdits[id];
      setEditedRows(updatedEdits);
    }
  };

  // Save all changes including new row
  const handleSaveAll = () => {
    const updatedRows = tableRows.map(row => editedRows[row.id] ? { ...row, ...editedRows[row.id] } : row);

    if (newRow) {
      if (newRow.age && isNaN(Number(newRow.age))) {
        alert('Age must be a number');
        return;
      }

      updatedRows.unshift({
        id: nanoid(),
        name: newRow.name || '',
        email: newRow.email || '',
        role: newRow.role || '',
        age: newRow.age ? Number(newRow.age) : 0,
      });

      setNewRow(null);
    }

    dispatch(bulkUpdate(updatedRows));
    setEditedRows({});
  };

  // Cancel all edits
  const handleCancelAll = () => {
    setEditedRows({});
    setNewRow(null);
  };

  return (
    <>
      <Stack direction="row" spacing={2} mb={2}>
        <Button variant="contained" onClick={() => setNewRow(columns.reduce((acc, col) => ({ ...acc, [col]: '' }), {}))}>
          Add New Row
        </Button>
        <Button variant="contained" onClick={handleSaveAll}>Save All</Button>
        <Button variant="outlined" onClick={handleCancelAll}>Cancel All</Button>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map(col => <TableCell key={col}>{col}</TableCell>)}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((row, idx) => (
              <TableRow key={row.id ?? `new-${idx}`}>
                {columns.map(col => (
                  <TableCell key={col}>
                    <TextField
                      size="small"
                      value={row.id ? editedRows[row.id]?.[col] ?? row[col] : newRow?.[col] ?? ''}
                      onChange={e => {
                        if (row.id) handleCellChange(row.id, col, e.target.value);
                        else setNewRow(prev => prev ? { ...prev, [col]: e.target.value } : null);
                      }}
                    />
                  </TableCell>
                ))}

                <TableCell>
                  {row.id ? (
                    <IconButton onClick={() => handleDeleteRow(row.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  ) : (
                    <>
                      <Button
                        size="small"
                        onClick={() => {
                          if (!newRow) return;

                          const { name, email, role, age } = newRow;
                          if (!name || !email || !role) { alert('Name, Email, and Role are required'); return; }
                          if (age && isNaN(Number(age))) { alert('Age must be a number'); return; }

                          dispatch(addRow({ id: nanoid(), name, email, role, age: age ? Number(age) : 0 }));
                          setNewRow(null);
                        }}
                      >
                        Save
                      </Button>
                      <Button size="small" onClick={() => setNewRow(null)}>Cancel</Button>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rowsToDisplay.length}
        rowsPerPage={rowsPerPage}
        page={currentPage}
        onPageChange={(e, newPage) => setCurrentPage(newPage)}
        rowsPerPageOptions={[10]}
      />
    </>
  );
}
