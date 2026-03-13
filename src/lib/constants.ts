export const SITE_NAME = 'EDU Marketplace';
export const SITE_DESCRIPTION = 'East Delta University Student Marketplace — Shop from verified student sellers';
export const SITE_URL = 'https://edumarketplace.edu.bd';
export const CURRENCY = '৳';
export const SHIPPING_FEE = 60;
export const FREE_SHIPPING_THRESHOLD = 2000;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/shop?view=categories' },
  { label: 'Sellers', href: '/shop?view=sellers' },
  { label: 'Become a Seller', href: '/become-seller' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const CUSTOMER_SIDEBAR_LINKS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'My Profile', href: '/dashboard/profile', icon: 'User' },
  { label: 'My Orders', href: '/dashboard/orders', icon: 'ShoppingBag' },
  { label: 'Addresses', href: '/dashboard/addresses', icon: 'MapPin' },
  { label: 'Wishlist', href: '/dashboard/wishlist', icon: 'Heart' },
  { label: 'Reviews', href: '/dashboard/reviews', icon: 'Star' },
  { label: 'Notifications', href: '/dashboard/notifications', icon: 'Bell' },
];

export const SELLER_SIDEBAR_LINKS = [
  { label: 'Dashboard', href: '/seller', icon: 'LayoutDashboard' },
  { label: 'Store Profile', href: '/seller/store', icon: 'Store' },
  { label: 'Products', href: '/seller/products', icon: 'Package' },
  { label: 'Add Product', href: '/seller/products/new', icon: 'PlusCircle' },
  { label: 'Orders', href: '/seller/orders', icon: 'ShoppingCart' },
  { label: 'Analytics', href: '/seller/analytics', icon: 'BarChart3' },
  { label: 'Earnings', href: '/seller/earnings', icon: 'Wallet' },
  { label: 'Reviews', href: '/seller/reviews', icon: 'Star' },
  { label: 'Notifications', href: '/seller/notifications', icon: 'Bell' },
];

export const ADMIN_SIDEBAR_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Sellers', href: '/admin/sellers', icon: 'Store' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Categories', href: '/admin/categories', icon: 'Tags' },
  { label: 'Orders', href: '/admin/orders', icon: 'ShoppingCart' },
  { label: 'Payments', href: '/admin/payments', icon: 'CreditCard' },
  { label: 'Commission', href: '/admin/commission', icon: 'Percent' },
  { label: 'Reports', href: '/admin/reports', icon: 'Flag' },
  { label: 'Reviews', href: '/admin/reviews', icon: 'MessageSquare' },
  { label: 'Homepage', href: '/admin/homepage', icon: 'Layout' },
  { label: 'Notifications', href: '/admin/notifications', icon: 'Bell' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
  { label: 'Roles', href: '/admin/roles', icon: 'Shield' },
  { label: 'Analytics', href: '/admin/analytics', icon: 'TrendingUp' },
];
