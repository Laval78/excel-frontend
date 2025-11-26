import React from 'react';
import { Snackbar, Alert } from '@mui/material';
import { CheckCircle, Error, Warning } from '@mui/icons-material';

export const Notification = ({ notification, onClose }) => {
  const getIcon = () => {
    switch (notification.severity) {
      case 'success':
        return <CheckCircle />;
      case 'error':
        return <Error />;
      case 'warning':
        return <Warning />;
      default:
        return <CheckCircle />;
    }
  };

  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert
        onClose={onClose}
        severity={notification.severity}
        icon={getIcon()}
        sx={{ width: '100%' }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};