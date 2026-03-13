export function formatPrice(price: number): string {
  return `৳${price.toLocaleString('en-BD')}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getDiscountPercentage(original: number, discounted: number): number {
  return Math.round(((original - discounted) / original) * 100);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    pending: 'var(--warning)',
    confirmed: 'var(--info)',
    shipped: 'var(--accent)',
    delivered: 'var(--success)',
    cancelled: 'var(--error)',
    paid: 'var(--success)',
    failed: 'var(--error)',
    refunded: 'var(--text-muted)',
    active: 'var(--success)',
    suspended: 'var(--warning)',
    banned: 'var(--error)',
    draft: 'var(--text-muted)',
    published: 'var(--success)',
  };
  return colors[status] || 'var(--text-secondary)';
}

export function getStatusBg(status: string): string {
  const colors: Record<string, string> = {
    pending: 'var(--warning-light)',
    confirmed: 'var(--info-light)',
    shipped: 'var(--accent-50)',
    delivered: 'var(--success-light)',
    cancelled: 'var(--error-light)',
    paid: 'var(--success-light)',
    failed: 'var(--error-light)',
    refunded: 'var(--border-light)',
    active: 'var(--success-light)',
    suspended: 'var(--warning-light)',
    banned: 'var(--error-light)',
    draft: 'var(--border-light)',
    published: 'var(--success-light)',
  };
  return colors[status] || 'var(--border-light)';
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
