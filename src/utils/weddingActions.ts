import { WEDDING_CONFIG } from '../config/weddingConfig';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
}

/**
 * Calculates remaining time strictly against 09 Jan 2027, 08:00 AM IST (+05:30),
 * ensuring consistent results regardless of the viewer's device timezone.
 */
export function getTimeRemaining(targetIsoIst: string = WEDDING_CONFIG.ceremony.startIsoIst): CountdownState {
  const targetMs = Date.parse(targetIsoIst);
  const nowMs = Date.now();
  const diffMs = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPassed: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isPassed: false,
  };
}

/**
 * Builds an RFC 5545 compliant .ics calendar invitation for
 * 09 January 2027, 08:00 AM - 10:00 AM IST (02:30 - 04:30 UTC).
 */
export function buildWeddingIcsContent(): string {
  const { couple, ceremony } = WEDDING_CONFIG;
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const summary = `${couple.bride} & ${couple.groom} — ${ceremony.name} Wedding Ceremony`;
  const location = ceremony.locationShort;
  const description = [
    `Together with our families, we joyfully invite you to the ${ceremony.name} ceremony of ${couple.bride} and ${couple.groom}.`,
    `Date: ${ceremony.fullDateDisplay}`,
    `Time: ${ceremony.timeWithZone}`,
    `Venue: ${ceremony.locationShort}`,
    `Directions: ${ceremony.mapUrl}`,
  ].join('\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aleesha and Ramees Raj//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:aleesha-ramees-raj-20270109@guruvayoor-wedding`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${ceremony.icsStartUtc}`,
    `DTEND:${ceremony.icsEndUtc}`,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    `URL:${ceremony.mapUrl}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: Aleesha & Ramees Raj Wedding Ceremony at Guruvayoor Temple',
    'TRIGGER:-P1D',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Downloads the generated .ics file cleanly across mobile and desktop browsers.
 */
export function downloadWeddingIcs(): boolean {
  try {
    const icsContent = buildWeddingIcsContent();
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Aleesha-weds-Ramees-Raj-Wedding.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch {
    return false;
  }
}

/**
 * Builds a pre-filled Google Calendar event link locked to Asia/Kolkata (IST).
 */
export function getGoogleCalendarUrl(): string {
  const { couple, ceremony } = WEDDING_CONFIG;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${couple.bride} & ${couple.groom} — ${ceremony.name} Wedding`,
    dates: `${ceremony.icsStartUtc}/${ceremony.icsEndUtc}`,
    ctz: 'Asia/Kolkata',
    location: ceremony.locationShort,
    details: `Together with our families, we joyfully invite you to the ${ceremony.name} ceremony of ${couple.bride} and ${couple.groom} at ${ceremony.locationShort}.\n\nDirections: ${ceremony.mapUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Builds a WhatsApp share URL containing a warm invitation message and live page URL.
 */
export function getWhatsAppShareUrl(): string {
  const { actions, ceremony } = WEDDING_CONFIG;
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : '';
  const parts = [
    actions.whatsappMessagePrefix,
    '',
    `Venue directions: ${ceremony.mapUrl}`,
    pageUrl ? `View invitation: ${pageUrl}` : '',
  ].filter((line, index, arr) => line !== '' || (index > 0 && arr[index - 1] !== ''));

  return `https://wa.me/?text=${encodeURIComponent(parts.join('\n'))}`;
}

/**
 * Copies text to the clipboard with a fallback for restricted in-app browsers.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
