export function getMessageAfterColon(message?: string): string {
  if (!message) return ''
  const colonIndex = message.indexOf(':')
  if (colonIndex !== -1 && colonIndex < message.length - 1) {
    return message.substring(colonIndex + 1).trim()
  }
  return message
}
