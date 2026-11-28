export const addMatch=(match)=>{
    return {
        type:"ADD_MATCH",
        payload:match,
    }
}
export const updateMatch=(match)=>{
    return {
        type:"UPDATE_MATCH",
        payload:match,
    }
}
export const deleteMatch=(id)=>{
    return {
        type:"DELETE_MATCH",
        payload:{id},
    }
}