'use client';
import React, { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Checkbox, Button, TextField, Box, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { toggleColumn, addColumn, reorderColumns } from '../store/columnsSlice';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Column } from '../types';

export default function ManageColumnsModal({ open, onClose }: { open:boolean; onClose:()=>void }) {
  const columns = useSelector((s: RootState) => s.columns);
  const dispatch = useDispatch();
  const [newCol, setNewCol] = useState({ key:'', label:'' });

  // simple reorder up/down
  const move = (index:number, dir:number) => {
    const next = [...columns];
    const ni = index+dir;
    if (ni<0 || ni>=next.length) return;
    const tmp = next[ni];
    next[ni] = next[index];
    next[index] = tmp;
    dispatch(reorderColumns(next));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        {columns.map((col, idx) => (
          <Box key={col.key} display="flex" alignItems="center" gap={1} sx={{mb:1}}>
            <IconButton size="small" onClick={()=>move(idx,-1)} disabled={idx===0}><DragIndicatorIcon /></IconButton>
            <FormControlLabel control={<Checkbox checked={col.visible} onChange={()=>dispatch(toggleColumn(col.key))} />} label={col.label} />
            <Button size="small" onClick={()=>move(idx,-1)}>↑</Button>
            <Button size="small" onClick={()=>move(idx,1)}>↓</Button>
          </Box>
        ))}

        <Box mt={2} display="flex" gap={1}>
          <TextField label="Key" size="small" value={newCol.key} onChange={(e)=>setNewCol(s=>({...s,key:e.target.value}))} />
          <TextField label="Label" size="small" value={newCol.label} onChange={(e)=>setNewCol(s=>({...s,label:e.target.value}))} />
          <Button onClick={()=>{
            if(!newCol.key||!newCol.label) return;
            const c: Column = { key:newCol.key, label:newCol.label, visible:true, sortable:false };
            dispatch(addColumn(c));
            setNewCol({ key:'', label:'' });
          }}>Add</Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
