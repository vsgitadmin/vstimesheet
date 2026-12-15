import { useEffect, useState } from 'react'
import { getDesignationsController } from '../Controllers/Designation'
import fallbackDesignations from '../Constants/designation'

// One shared request per page load; HR edits call refreshDesignations() to reset it.
let cache = null
let inflight = null
const listeners = new Set()

const fetchDesignations = () => {
    if (!inflight) {
        inflight = getDesignationsController()
            .then((res) => {
                cache = (res?.data?.response?.data || []).map((d) => d.name)
                return cache
            })
            .catch((err) => {
                console.log(err)
                inflight = null
                return fallbackDesignations
            })
    }
    return inflight
}

export const refreshDesignations = () => {
    cache = null
    inflight = null
    return fetchDesignations().then((list) => {
        listeners.forEach((fn) => fn(list))
        return list
    })
}

// Returns { designations, loaded }: an array of designation names from the server.
const useDesignations = () => {
    const [designations, setDesignations] = useState(cache || [])
    const [loaded, setLoaded] = useState(!!cache)

    useEffect(() => {
        let active = true
        const update = (list) => { if (active) { setDesignations(list); setLoaded(true) } }
        listeners.add(update)
        if (!cache) fetchDesignations().then(update)
        return () => { active = false; listeners.delete(update) }
    }, [])

    return { designations, loaded }
}

export default useDesignations
