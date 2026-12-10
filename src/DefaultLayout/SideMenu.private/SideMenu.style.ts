import { Box, styled } from '@mui/material';
import SimpleBar from 'simplebar-react';

export const StyledSimpleBar = styled(SimpleBar)`
  max-height: 100%;
`;

export const StyledLogoContainerBox = styled(Box)(({ theme }) => ({
  borderBottom: 'thin solid transparent',
  color: theme.palette.text.primary,
}));
