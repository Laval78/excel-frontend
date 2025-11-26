import React, { useState } from 'react';
import { Box, Paper, Alert, Button, TextField } from '@mui/material';
import { CallSplit, AlertCircle } from '@mui/icons-material';
import { FileUploadZone } from '../merge/FileUploadZone';
import { useFileUpload } from '../../hooks/useFileUpload';

export const SplitTab = ({ loading, onSplit }) => {
  const { files: file, handleFileSelect, clearFiles, inputRef } = useFileUpload(false);
  const [column, setColumn] = useState('');
  const [error, setError] = useState('');

  const handleColumnChange = (e) => {
    const value = e.target.value;
    
    const englishOnly = /^[A-Za-z]*$/;
    
    if (englishOnly.test(value)) {
      setColumn(value.toUpperCase());
      setError('');
    } else {
      setError('Тільки англійські літери');
    }
  };

  const handleSubmit = () => {
    if (!column) {
      setError('Вкажіть стовбець');
      return;
    }
    onSplit(file, column);
    clearFiles();
    setColumn('');
    setError('');
  };

  return (
    <Box>
      <FileUploadZone
        onFileSelect={handleFileSelect}
        selectedFile={file}
        loading={loading}
        inputRef={inputRef}
      />

      {file && (
        <Paper variant="outlined" sx={{ p: 3, bgcolor: 'grey.50', mt: 3 }}>
          <Alert severity="info" sx={{ mb: 3 }}>
            <strong>Вкажіть букву стовбця</strong> (A, B, C тощо. Обов'язково англійську*), 
            по котрому потрібно розділити файл
          </Alert>

          <TextField
            fullWidth
            label="Стовбець для розділення"
            placeholder="Наприклад: A, B, C"
            value={column}
            onChange={handleColumnChange}
            error={!!error}
            helperText={error || 'Введіть літери англійською'}
            disabled={loading}
            inputProps={{
              maxLength: 3,
              style: { textTransform: 'uppercase' },
              pattern: '[A-Za-z]*',
            }}
            sx={{ mb: 2 }}
          />

          <Button
            fullWidth
            variant="contained"
            startIcon={<CallSplit />}
            onClick={handleSubmit}
            disabled={loading || !column || !!error}
          >
            {loading ? 'Розділення...' : 'Розділити файл'}
          </Button>
        </Paper>
      )}
    </Box>
  );
};