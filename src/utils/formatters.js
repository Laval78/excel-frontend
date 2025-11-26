export const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

export const getFileExtension = (filename) => {
  return filename.slice(((filename.lastIndexOf('.') - 1) >>> 0) + 2);
};

export const isExcelFile = (file) => {
  const validExtensions = ['xlsx', 'xls'];
  const extension = getFileExtension(file.name);
  return validExtensions.includes(extension.toLowerCase());
};