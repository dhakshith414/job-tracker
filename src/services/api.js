import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})

export const fetchSuggestedCompanies = async () => {
  const { data } = await api.get('/products?limit=10&select=title,brand,thumbnail')
  return data.products
}

export const getLogoUrl = (domain) => {
  if (!domain) return null
  return `https://logo.clearbit.com/${domain}`
}

export default api