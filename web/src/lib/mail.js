// На компьютере открываем Gmail в браузере (mailto там часто не открывает ничего),
// на телефоне оставляем обычный mailto — он запускает почтовое приложение.
const isDesktop = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const gmailUrl = (to, subject = '', body = '') =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${subject ? '&su=' + encodeURIComponent(subject) : ''}${body ? '&body=' + encodeURIComponent(body) : ''}`;

export const mailtoUrl = (to, subject = '', body = '') =>
  `mailto:${to}${subject || body ? '?' : ''}${[subject && 'subject=' + encodeURIComponent(subject), body && 'body=' + encodeURIComponent(body)].filter(Boolean).join('&')}`;

// onClick для ссылки с href=mailto:
export const onMailClick = (to, subject, body) => e => {
  if (!isDesktop()) return;
  e.preventDefault();
  window.open(gmailUrl(to, subject, body), '_blank', 'noopener');
};

// программное открытие письма (для запасного пути формы)
export const openMail = (to, subject, body) => {
  if (isDesktop()) window.open(gmailUrl(to, subject, body), '_blank', 'noopener');
  else window.location.href = mailtoUrl(to, subject, body);
};
