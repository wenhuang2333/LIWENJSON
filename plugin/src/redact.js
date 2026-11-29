export function redactSecrets(text) {
  if (typeof text !== 'string') return text
  return text
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [REDACTED]')
    .replace(
      /("?(?:authorization|api[-_]?key|access[-_]?token|refresh[-_]?token|token|secret|password|passwd|client[-_]?secret|cookie|set[-_]?cookie|private[-_]?key)"?\s*[:=]\s*)("(?:[^"\\]|\\.)*"|[^\s,;}]+)/gi,
      (match, prefix, value) => (value.toLowerCase().startsWith('bearer') ? match : `${prefix}"[REDACTED]"`),
    )
    .replace(/-----BEGIN [^-]+-----[\s\S]*?-----END [^-]+-----/g, '[REDACTED PRIVATE KEY]')
}
