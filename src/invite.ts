// ✨ Everything a guest reads lives here — edit this one file to change the invitation.

export const invite = {
  // Hero
  eyebrow: 'You are invited to',
  eventName: 'Christmas Night',
  year: '2026',
  host: 'North Western II Region',
  
  // When — local time
  start: '2026-12-24T19:00:00',
  end: '2026-12-24T23:30:00',
  dateLong: 'Thursday, 24 December',
  dateShort: '24 · 12 · 2026',
  time: '7:00 PM',
  timeNote: 'until late',

  // Where
  venue: 'Cinnamon Grand',
  venueArea: 'Colombo 03',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Cinnamon+Grand+Colombo',

  // Little extras
  dressCode: 'Red, Gold & Sparkle',
  rsvpBy: '15 December',

  // RSVP
  coordinatorName: 'D. Weerasinghe',
  coordinatorPhone: '0773596407',
  coordinatorWhatsApp: '94773596407',
  rsvpScriptUrl:
    'https://script.google.com/macros/s/AKfycbyYmA37U1_fjTdyLirO-oe75enhyNW9GW9eCaRftZGXUcS1ekWxDPnyPZUbrBWgX0gkSg/exec',

  music: '/xmas/jingle-bells-musicbox.mp3',
};

const toUtcStamp = (local: string) =>
  new Date(local).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export const googleCalendarLink = () => {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${invite.eventName} ${invite.year}`,
    dates: `${toUtcStamp(invite.start)}/${toUtcStamp(invite.end)}`,
    details: `${invite.eventName} · ${invite.host}`,
    location: `${invite.venue}, ${invite.venueArea}`,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
};
