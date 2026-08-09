export function calculateDaysUnemployed(lastExperienceDate: string): {
  days: number;
  monthsAndDaysText: string;
} {
  if (!lastExperienceDate) {
    return { days: 0, monthsAndDaysText: '0 dias' };
  }

  const [year, month, day] = lastExperienceDate.split('-').map(Number);
  const startDate = new Date(year, month - 1, day);
  startDate.setHours(0, 0, 0, 0);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffTime = today.getTime() - startDate.getTime();
  const days = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));

  if (days === 0) {
    return { days: 0, monthsAndDaysText: 'Hoje é o 1º dia' };
  }

  const months = Math.floor(days / 30);
  const remDays = days % 30;

  let text = '';
  if (months > 0) {
    const monthLabel = months === 1 ? '1 mês' : `${months} meses`;
    if (remDays > 0) {
      const dayLabel = remDays === 1 ? '1 dia' : `${remDays} dias`;
      text = `${monthLabel} e ${dayLabel}`;
    } else {
      text = monthLabel;
    }
  } else {
    text = days === 1 ? '1 dia' : `${days} dias`;
  }

  return { days, monthsAndDaysText: text };
}

export function formatDateToBR(dateStr: string): string {
  if (!dateStr) return '-';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const [y, m, d] = parts;
    return `${d}/${m}/${y}`;
  }
  return dateStr;
}

export function getRelativeTimeLabel(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const targetDate = new Date(year, month - 1, day);
  targetDate.setHours(0, 0, 0, 0);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffDays = Math.floor((today.getTime() - targetDate.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Inscrito hoje';
  if (diffDays === 1) return 'Inscrito ontem';
  if (diffDays > 1) return `Há ${diffDays} dias`;
  if (diffDays < 0) return `Em ${Math.abs(diffDays)} dias`;
  return '';
}

export function sanitizeUrl(url: string): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/** Retorna um array de datas (YYYY-MM-DD) entre startDate e endDate (inclusive) */
export function getDateRange(startDate: string, endDate: string): string[] {
  if (!startDate || !endDate) return [];
  const dates: string[] = [];
  const [sy, sm, sd] = startDate.split('-').map(Number);
  const [ey, em, ed] = endDate.split('-').map(Number);
  const current = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

export function todayStr(): string {
  return new Date().toISOString().split('T')[0];
}
