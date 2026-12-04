export async function submitPrayerRequest(request) {
  if (!request || typeof request.message !== 'string' || !request.message.trim()) {
    throw new TypeError('A prayer request message is required.')
  }

  return { submitted: false, reason: 'not-configured' }
}
