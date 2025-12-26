import {
  SquaresFour,
  PlusCircle,
  Package,
  ShoppingCart,
  Storefront,
  ShoppingBag,
  UserCircle,
} from '@phosphor-icons/react';
import React from 'react';
import { NavLink } from 'react-router-dom';

export const sidebarItems = [
  {
    key: 'Dashboard',
    label: <NavLink to='/'>DASHBOARD</NavLink>,
    icon: React.createElement(SquaresFour, { weight: 'fill', size: 20 }),
  },
  {
    key: 'Add Product',
    label: <NavLink to='/create-product'>ADD PRODUCT</NavLink>,
    icon: React.createElement(PlusCircle, { weight: 'fill', size: 20 }),
  },
  {
    key: 'Manage Products',
    label: <NavLink to='/products'>MANAGE PRODUCTS</NavLink>,
    icon: React.createElement(Package, { weight: 'fill', size: 20 }),
  },
  {
    key: 'Manage Sales',
    label: <NavLink to='/sales'>MANAGE SALES</NavLink>,
    icon: React.createElement(ShoppingCart, { weight: 'fill', size: 20 }),
  },
  {
    key: 'Manage Seller',
    label: <NavLink to='/sellers'>MANAGE SELLERS</NavLink>,
    icon: React.createElement(Storefront, { weight: 'fill', size: 20 }),
  },
  {
    key: 'Manage Purchase',
    label: <NavLink to='/purchases'>MANAGE PURCHASES</NavLink>,
    icon: React.createElement(ShoppingBag, { weight: 'fill', size: 20 }),
  },
  // {
  //   key: 'Sales History',
  //   label: <NavLink to='/sales-history'>SALES HISTORY</NavLink>,
  //   icon: React.createElement(HistoryOutlined),
  // },
  {
    key: 'Profile',
    label: <NavLink to='/profile'>PROFILE</NavLink>,
    icon: React.createElement(UserCircle, { weight: 'fill', size: 20 }),
  },
];
