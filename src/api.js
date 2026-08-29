import axios from 'axios'

const backEndApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV
        ? 'http://localhost:9090'
        : 'https://gameboardbackend.onrender.com')
})

export const getTile = (tileType) => {
    return backEndApi.get(`/api/tiles/${tileType}`)
    .then((response) => {
        return response.data
    })
}
