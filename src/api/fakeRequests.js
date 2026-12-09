import rawRequests from '../data/requests.json'

export const requests = rawRequests

export const getRequestById = (id) =>
  requests.find((request) => String(request.id) === String(id)) ?? null
