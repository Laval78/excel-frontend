import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Tabs,
  Tab,
  LinearProgress,
  ThemeProvider,
  CssBaseline,
} from '@mui/material';
import { Merge, CallSplit } from '@mui/icons-material';

import { theme } from './theme';
import { Header } from './components/layout/Header';
import { TabPanel } from './components/common/TabPanel';
import { Notification } from './components/common/Notification';
import { MergeTab } from './components/merge/MergeTab';
import { SplitTab } from './components/split/SplitTab';
import { useNotification } from './hooks/useNotification';
import { excelService } from './services/excelService';

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const { notification, showNotification, hideNotification } = useNotification();

  const handleMerge = async (files) => {
    if (files.length === 0) {
      showNotification('Оберіть хоча б один файл', 'warning');
      return;
    }

    setLoading(true);
    try {
      const blob = await excelService.mergeFiles(files);
      excelService.downloadFile(blob, 'merged.xlsx');
      showNotification('Файли успішно об’єднані!');
    } catch (error) {
      showNotification('Помилка при об’єднанні файлів', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSplit = async (file, column) => {
    if (!file || !column) {
      showNotification('Оберіть файл та вкажіть стовпець', 'warning');
      return;
    }

    setLoading(true);
    try {
      const blob = await excelService.splitFile(file, column);
      excelService.downloadFile(blob, 'split_files.zip');
      showNotification('Файл успішно розділено!');
    } catch (error) {
      showNotification('Помилка при розділенні файлу', 'error');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          py: 4,
          px: 2,
        }}
      >
        <Container maxWidth="md">
          <Header />

          <Paper elevation={3} sx={{ borderRadius: '0 0 16px 16px' }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              variant="fullWidth"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              <Tab icon={<Merge />} iconPosition="start" label="Об’єднати" />
              <Tab icon={<CallSplit />} iconPosition="start" label="Розділити" />
            </Tabs>

            {loading && <LinearProgress />}

            <Box sx={{ p: 3 }}>
              <TabPanel value={tabValue} index={0}>
                <MergeTab loading={loading} onMerge={handleMerge} />
              </TabPanel>

              <TabPanel value={tabValue} index={1}>
                <SplitTab loading={loading} onSplit={handleSplit} />
              </TabPanel>
            </Box>
          </Paper>
        </Container>

        <Notification
          notification={notification}
          onClose={hideNotification}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
