import { useState, useRef } from 'react';

export const useFileUpload = (multiple = false) => {
  const [files, setFiles] = useState(multiple ? [] : null);
  const inputRef = useRef(null);

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    
    if (multiple) {
      setFiles((prev) => [...prev, ...selectedFiles]);
    } else {
      setFiles(selectedFiles[0] || null);
    }
    
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const removeFile = (index) => {
    if (multiple) {
      setFiles((prev) => prev.filter((_, i) => i !== index));
    } else {
      setFiles(null);
    }

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const clearFiles = () => {
    setFiles(multiple ? [] : null);
    
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return {
    files,
    handleFileSelect,
    removeFile,
    clearFiles,
    inputRef,
  };
};