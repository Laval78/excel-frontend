import React from 'react';
import { Paper, Box, Typography } from '@mui/material';
import { Description } from '@mui/icons-material';

export const Header = () => (
  <Paper
    elevation={3}
    sx={{
      background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
      color: 'white',
      borderRadius: '16px 16px 0 0',
      p: 3,
    }}
  >
    <Box display="flex" alignItems="center" gap={2}>
      <Description sx={{ fontSize: 40 }} />
      <Box>
        <Typography variant="h4" fontWeight="bold">
          Excel Tool
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: 'rgba(255,255,255,0.9)', mt: 0.5 }}
        >
        </Typography>
      </Box>
    </Box>
  </Paper>
);
