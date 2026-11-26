const CORE_SERVICES_URL = 'https://crmservices.srmu.ac.in:7074/api/crm/public/core'

export async function getPublicCoreData(endpoint: string, signal?: AbortSignal): Promise<unknown> {
  let response: Response

  try {
    response = await fetch(`${CORE_SERVICES_URL}/${endpoint}`, {
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Network request failed.'
    throw new Error(`Could not connect to the admissions service: ${reason}`, { cause: error })
  }

  if (!response.ok) {
    throw new Error(
      `Admissions service returned ${response.status} ${response.statusText} for ${endpoint}.`,
    )
  }

  try {
    return await response.json()
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Invalid JSON response.'
    throw new Error(`Admissions service returned invalid data for ${endpoint}: ${reason}`, {
      cause: error,
    })
  }
}
