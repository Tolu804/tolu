import React from 'react';
import { Grid as MuiGrid } from '@mui/material';
import { GridProps } from '../types';

export const Grid: React.FC<GridProps> = ({ children, ...props }) => {
  return <MuiGrid {...props}>{children}</MuiGrid>;
};
