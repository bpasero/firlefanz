// © 2026 Benjamin Pasero. All rights reserved.
// https://github.com/bpasero/firlefanz

/** Christmas season: 1 December through Epiphany (6 January), in local time. */
export function isChristmasSeason(d: Date = new Date()): boolean {
  const month = d.getMonth()
  return month === 11 || (month === 0 && d.getDate() <= 6)
}

/** Seasonal greeting, or null when the usual time-of-day greeting should show. */
export function christmasGreeting(lang: string, d: Date = new Date()): string | null {
  if (d.getMonth() !== 11 || d.getDate() > 26) return null
  if (d.getDate() >= 24) return lang === 'en' ? 'Merry Christmas, little dreamer' : 'Frohe Weihnachten, kleiner Träumer'
  return lang === 'en' ? 'Happy Advent, little dreamer' : 'Schöne Adventszeit, kleiner Träumer'
}
