import { useState } from 'react';
import { Paper, Box, Typography, Button, Alert } from '@mui/material';
import { Upload } from '@mui/icons-material';

export const FileUploadZone = ({
  onFileSelect,
  multiple = false,
  selectedFile,
  loading,
  inputRef,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const validateFiles = (files) => {
    const validFiles = [];
    const invalidFiles = [];

    Array.from(files).forEach((file) => {
      const fileName = file.name.toLowerCase();
      if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });

    return { validFiles, invalidFiles };
  };

  const handleFileValidation = (files) => {
    if (!files || files.length === 0) return;

    const { validFiles, invalidFiles } = validateFiles(files);

    if (invalidFiles.length > 0) {
      setError(
        `Невірний формат файлів: ${invalidFiles.join(', ')}. Дозволені лише .xlsx та .xls файли.`
      );
      
      if (inputRef?.current) {
        inputRef.current.value = '';
      }
      
      setTimeout(() => setError(''), 5000);
      
      return;
    }

    if (validFiles.length > 0) {
      setError('');
      const syntheticEvent = {
        target: {
          files: validFiles,
        },
      };
      onFileSelect(syntheticEvent);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (loading) return;

    const droppedFiles = e.dataTransfer.files;
    handleFileValidation(droppedFiles);
  };

  const handleInputChange = (e) => {
    const files = e.target.files;
    handleFileValidation(files);
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      
      <Paper
        variant="outlined"
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        sx={{
          border: '2px dashed',
          borderColor: isDragging ? 'primary.main' : error ? 'error.main' : 'grey.300',
          borderRadius: 2,
          p: 4,
          textAlign: 'center',
          bgcolor: isDragging ? 'primary.50' : 'grey.50',
          transition: 'all 0.3s',
          cursor: loading ? 'not-allowed' : 'pointer',
          '&:hover': {
            borderColor: error ? 'error.main' : 'primary.main',
            bgcolor: 'grey.100',
          },
        }}
      >
        <Upload
          sx={{
            fontSize: 48,
            color: isDragging ? 'primary.main' : error ? 'error.main' : 'grey.400',
            mb: 2,
            transition: 'all 0.3s',
          }}
        />
        <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
          {isDragging
            ? 'Відпустіть файли тут'
            : multiple
            ? "Оберіть файли для об'єднання"
            : 'Оберіть файл для розділення'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {isDragging
            ? multiple
              ? 'Відпустіть файли для завантаження'
              : 'Відпустіть файл для завантаження'
            : multiple
            ? "Усі файли будуть об'єднані в один документ"
            : 'Файл буде розділено за значенням у вказаному стовпці'}
        </Typography>
        {!isDragging && (
          <>
            <Button
              component="label"
              variant="contained"
              startIcon={<Upload />}
              disabled={loading}
            >
              {selectedFile ? 'Файл обрано' : 'Завантажити файли'}
              <input
                ref={inputRef}
                type="file"
                hidden
                multiple={multiple}
                accept=".xlsx,.xls"
                onChange={handleInputChange}
              />
            </Button>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mt: 2 }}
            >
              або перетягніть файли сюди
            </Typography>
            <Typography
              variant="caption"
              color="primary.main"
              sx={{ display: 'block', mt: 1, fontWeight: 600 }}
            >
              Дозволені формати: .xlsx, .xls
            </Typography>
          </>
        )}
        {selectedFile && !isDragging && (
          <Typography variant="body2" sx={{ mt: 2, fontWeight: 600 }}>
            {selectedFile.name}
          </Typography>
        )}
      </Paper>
    </Box>
  );
};