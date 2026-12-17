export function deletionDraft(recipient: string) {
  const subject = 'Hayag data deletion request'
  const body = 'Hello Hayag team,\r\n\r\nPlease review my request to delete personal data associated with this email address. Please confirm which records can be deleted and which need to be retained.\r\n\r\nOrganization and records to review:\r\n'
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
