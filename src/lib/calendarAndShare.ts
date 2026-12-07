import { InvitationConfig } from '../config/invitationConfig';

function toIcsUtcString(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadCalendarIcs(config: InvitationConfig): void {
  const start = new Date(config.weddingDate.targetISO);
  const validStart = Number.isNaN(start.getTime()) ? new Date(Date.now() + 60 * 86400000) : start;
  const end = new Date(validStart.getTime() + config.weddingDate.durationHours * 3600000);

  const summary = `${config.brandTitle} — ${config.groom.name} & ${config.bride.name}`;
  const location = `${config.venue.name}, ${config.venue.addressLine}`;
  const description = config.familyWelcomeMessage;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Khans Invitation//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:khans-invitation-${validStart.getTime()}@invitation`,
    `DTSTAMP:${toIcsUtcString(new Date())}`,
    `DTSTART:${toIcsUtcString(validStart)}`,
    `DTEND:${toIcsUtcString(end)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'khans-invitation-save-the-date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(config: InvitationConfig): string {
  const start = new Date(config.weddingDate.targetISO);
  const validStart = Number.isNaN(start.getTime()) ? new Date(Date.now() + 60 * 86400000) : start;
  const end = new Date(validStart.getTime() + config.weddingDate.durationHours * 3600000);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${config.brandTitle} — ${config.groom.name} & ${config.bride.name}`,
    dates: `${toIcsUtcString(validStart)}/${toIcsUtcString(end)}`,
    details: config.familyWelcomeMessage,
    location: `${config.venue.name}, ${config.venue.addressLine}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getPublicInvitationUrl(): string {
  if (typeof window === 'undefined') return '';
  return window.location.href.split('#')[0];
}

export function getWhatsAppShareUrl(message: string, shareUrl: string): string {
  const text = `${message} ${shareUrl}`.trim();
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
