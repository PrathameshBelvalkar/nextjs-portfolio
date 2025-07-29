export const vulgarWords = [
  // Mild profanity
  "damn",
  "hell",
  "crap",
  "piss",

  // Strong profanity
  "fuck",
  "shit",
  "bitch",
  "bastard",
  "asshole",
  "ass",

  // Offensive terms
  "idiot",
  "stupid",
  "moron",
  "retard",
  "dumb",

  // Variations and common misspellings
  "f*ck",
  "f**k",
  "sh*t",
  "sh**",
  "b*tch",
  "a**hole",
  "a$$hole",
  "fck",
  "sht",
  "btch",

  // Other inappropriate content
  "hate",
  "kill",
  "die",
  "murder",
  "suicide",

  // Spam-like content
  "viagra",
  "casino",
  "lottery",
  "winner",
  "congratulations you won",
  "click here now",
  "free money",
  "get rich quick",
]

export function containsVulgarWords(text: string): boolean {
  const lowerText = text.toLowerCase()
  return vulgarWords.some((word) => {
    // Check for exact word matches (with word boundaries)
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i")
    return regex.test(lowerText)
  })
}

export function getVulgarWords(text: string): string[] {
  const lowerText = text.toLowerCase()
  return vulgarWords.filter((word) => {
    const regex = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i")
    return regex.test(lowerText)
  })
}
