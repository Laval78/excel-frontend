const API_BASE_URL = 'http://192.168.56.17:5000/api/Excel'; //якщо від докера Андрія
// const API_BASE_URL = 'http://192.168.12.171:5000/api/Excel'; // якщо від свого адресу

export const excelService = {
  async mergeFiles(files) {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));

    const response = await fetch(`${API_BASE_URL}/merge`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Помилка при обьеднанні файлів');
    }

    return response.blob();
  },

  async splitFile(file, columnLetter) {
    const formData = new FormData();
    formData.append('File', file);
    formData.append('ColumnLetter', columnLetter.toUpperCase());

    const response = await fetch(`${API_BASE_URL}/split`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Помилка при розділенні файлів');
    }

    return response.blob();
  },

  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  },
};