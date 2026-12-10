import { alpha, ListItemButton, ListItemIcon, ListItemText, styled } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';

export const StyledListItemButton = styled(ListItemButton)(({ theme }) => ({
  paddingLeft: 10,
  paddingRight: 10,
  borderRadius: '0.5rem',
  fontWeight: 600,
  '&.selected': {
    backgroundColor: 'white',
  },
  '&.sub-item-selected': {
    backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
  },
  '&:hover, &.selected:hover': {
    backgroundColor: theme.palette.grey['100'],

    '&.sub-item-selected': {
      backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
    },
  },
}));

export const StyledListItemIcon = styled(ListItemIcon)(({ theme }) => ({
  color: theme.palette.grey['600'],
  minWidth: 0,
  fontSize: 8,
  '&.is-sub-item': {
    opacity: 0.3,
  },
  '&.selected, &.sub-item-selected': {
    color: theme.palette.primary.main,
    opacity: 1,
  },
}));

export const StyledListItemText = styled(ListItemText)(({ theme }) => ({
  color: theme.palette.grey['700'],
  '.MuiTypography-root': {
    fontWeight: 600,
  },
  '&.selected, &.sub-item-selected': {
    color: theme.palette.primary.main,
  },
}));

export const StyledExpandMore = styled(ExpandMore)(({ theme }) => ({
  marginTop: 'auto',
  marginBottom: 'auto',
  '@keyframes open': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(180deg)' } },
  '@keyframes close': { '0%': { transform: 'rotate(180deg)' }, '100%': { transform: 'rotate(0deg)' } },
  '&.sub-item-selected': {
    color: theme.palette.primary.main,
  },
}));
