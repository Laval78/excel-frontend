import {
  Paper,
  Box,
  Typography,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Button,
} from '@mui/material';
import { Description, Close, Merge } from '@mui/icons-material';
import { formatFileSize } from '../../utils/formatters';

export const FileList = ({ files, onRemove, onSubmit, loading }) => (
  <Paper variant="outlined" sx={{ p: 3, bgcolor: 'grey.50' }}>
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
      <Typography variant="h6" fontWeight={600}>
        Завантажено файлів
      </Typography>
      <Chip label={files.length} color="primary" size="small" />
    </Box>

    <List sx={{ mb: 2 }}>
      {files.map((file, index) => (
        <ListItem
          key={`${file.name}-${file.size}-${index}`}
          sx={{
            bgcolor: 'white',
            mb: 1,
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'grey.200',
          }}
        >
          <ListItemIcon>
            <Description color="primary" />
          </ListItemIcon>
          <ListItemText
            primary={file.name}
            secondary={formatFileSize(file.size)}
            primaryTypographyProps={{ noWrap: true }}
          />
          <ListItemSecondaryAction>
            <IconButton edge="end" onClick={() => onRemove(index)} color="error">
              <Close />
            </IconButton>
          </ListItemSecondaryAction>
        </ListItem>
      ))}
    </List>

    <Button
      fullWidth
      variant="contained"
      startIcon={<Merge />}
      onClick={onSubmit}
      disabled={loading || files.length < 2}
    >
      {loading ? "Об'єднання..." : "Об'єднати файли"}
    </Button>
  </Paper>
);