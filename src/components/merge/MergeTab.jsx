import React from 'react';
import { Box } from '@mui/material';
import { FileUploadZone } from './FileUploadZone';
import { FileList } from './FileList';
import { useFileUpload } from '../../hooks/useFileUpload';

export const MergeTab = ({ loading, onMerge }) => {
  const { files, handleFileSelect, removeFile, clearFiles, inputRef } = useFileUpload(true);

  const handleSubmit = () => {
    onMerge(files);
    clearFiles();
  };

  return (
    <Box>
      <FileUploadZone
        onFileSelect={handleFileSelect}
        multiple
        loading={loading}
        inputRef={inputRef}
      />
      {files.length > 0 && (
        <Box mt={3}>
          <FileList
            files={files}
            onRemove={removeFile}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </Box>
      )}
    </Box>
  );
};