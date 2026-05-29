export const formatDate = (dateStr: string): string => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

export const truncate = (text: string, maxLen: number): string =>
  text.length > maxLen ? text.slice(0, maxLen) + '...' : text;

export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

export const getAvailabilityLabel = (available: number, total: number) => {
  if (available === 0) return { label: 'Hết sách', color: 'text-red-600 bg-red-50 border-red-200' };
  if (available <= 1) return { label: 'Còn 1 cuốn', color: 'text-yellow-700 bg-yellow-50 border-yellow-200' };
  return { label: `Còn ${available}/${total} cuốn`, color: 'text-green-700 bg-green-50 border-green-200' };
};
