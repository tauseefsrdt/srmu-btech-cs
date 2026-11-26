const RMQ_BASE_URL = 'https://crmservices.srmu.ac.in:4040'

async function request(method: string, url: string, data?: any) {
  const cleanUrl = url.startsWith('/') ? url : `/${url}`
  const fullUrl = `${RMQ_BASE_URL}${cleanUrl}`

  const response = await fetch(fullUrl, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
  })

  const text = await response.text()
  let responseData: any = null
  try {
    responseData = text ? JSON.parse(text) : null
  } catch {
    responseData = text
  }

  if (!response.ok) {
    const error: any = new Error(
      (responseData && typeof responseData === 'object' && (responseData.error || responseData.message)) ||
      `Request failed with status ${response.status}`
    )
    error.response = { data: responseData, status: response.status }
    throw error
  }

  return { data: responseData }
}

export const rmqApi = {
  get: (url: string) => request('GET', url),
  post: (url: string, data?: any) => request('POST', url, data),
}
