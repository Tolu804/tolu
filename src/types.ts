import { Product } from './data/mockProducts';

export interface CartItem extends Product {
  quantity: number;
}

// Common type for MUI Grid props
export interface GridProps {
  item?: boolean;
  container?: boolean;
  xs?: number | boolean;
  sm?: number | boolean;
  md?: number | boolean;
  lg?: number | boolean;
  xl?: number | boolean;
  spacing?: number;
  children?: React.ReactNode;
  component?: React.ElementType;
}
