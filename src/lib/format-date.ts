export function formatDateTime(
  isoOrSql: string,
  options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  },
): string {
  const normalized =
    /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}/.test(isoOrSql) &&
    !/(Z|[+-]\d{2}:?\d{2})$/.test(isoOrSql)
      ? `${isoOrSql.replace(' ', 'T')}Z`
      : isoOrSql;

  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return isoOrSql;

  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    ...options,
  }).format(date);
}