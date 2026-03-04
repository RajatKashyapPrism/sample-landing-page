// api.js - API utility functions

/**
 * Submit lead form data to the API
 * @param {{ name: string, email: string, message: string }} data
 * @returns {Promise<object>}
 */
export async function submitLead(data) {
  const response = await fetch('/api/lead', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Failed to submit form. Please try again.')
  }

  return response.json()
}
