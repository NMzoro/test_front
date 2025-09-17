import { api } from "./api"

export const fetching = {
    fetchStatistics:async()=>{
        return await api.get('/statistics')
    }
}