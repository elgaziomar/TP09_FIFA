export const addClub=(club)=>{
    return {
        type:"ADD_CLUB",
        payload:club,
    }
}
export const updateClub=(club)=>{
    return {
        type:"UPDATE_CLUB",
        payload:club,
    }
}
export const deleteClub=(id)=>{
    return {
        type:"DELETE_CLUB",
        payload:{id},
    }
}