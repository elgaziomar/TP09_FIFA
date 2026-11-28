export const addPlayer=(player)=>{
    return {
        type:"ADD_PLAYER",
        payload:player,
    }
}
export const updatePlayer=(player)=>{
    return {
        type:"UPDATE_PLAYER",
        payload:player,
    }
}
export const deletePlayer=(id)=>{
    return {
        type:"DELETE_PLAYER",
        payload:{id},
    }
}