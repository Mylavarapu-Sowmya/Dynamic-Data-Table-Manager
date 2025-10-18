'use client';
import React from 'react';
import { IconButton } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

interface ThemeToggleProps {
  dark: boolean;
  setDark: (dark: boolean) => void;
}

export default function ThemeToggle({ dark, setDark }: ThemeToggleProps) {
  const toggleTheme = () => setDark(!dark);

  return (
    <IconButton onClick={toggleTheme}>
      {dark ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
}
