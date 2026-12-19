export function formatDisplayNameFromUser(user) {
  if (!user) return '';
  if (user.displayName && user.displayName.trim()) {
    return user.displayName.trim();
  }
  const email = user.email || '';
  const localPart = email.split('@')[0] || 'Usuario';
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

export function getUserInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}