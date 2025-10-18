'use client';
import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store, persistor } from '../store';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Button } from '@mui/material';
import DataTable from '../components/DataTable';
import ImportExport from '../components/ImportExport';
import ManageColumnsModal from '../components/ManageColumnsModal';
import ThemeToggle from '../components/ThemeToggle';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const [openCols, setOpenCols] = useState(false);
  const theme = createTheme({ palette: { mode: dark ? 'dark' : 'light' } });

  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <Container sx={{ mt: 4 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Box display="flex" gap={2}>
                    <ImportExport />
                    <Button size="small" onClick={() => setOpenCols(true)}>
                      Manage Columns
                    </Button>
                  </Box>
                  <ThemeToggle dark={dark} setDark={setDark} />
                </Box>

                <DataTable />

                <ManageColumnsModal open={openCols} onClose={() => setOpenCols(false)} />
              </Container>
            </ThemeProvider>
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
