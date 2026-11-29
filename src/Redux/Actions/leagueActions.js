import axios from "axios";

export const fetchLeagues=()=>{
    return(dispatch)=>{
        axios.get("https://worldcup26.ir/get/soccer/leagues")
             .then((response)=>{
                dispatch({
                    type:"SET_LEAGUE",
                    payload:response.data.leagues,
                })
             })
             .catch((error)=>{
                console.log(error)
             });
    };
};

export const addLeague=(League)=>{
    return {
        type:"ADD_LEAGUE",
        payload:League,
    }
}
export const updateLeague=(League)=>{
    return {
        type:"UPDATE_LEAGUE",
        payload:League,
    }
}
export const deleteLeague=(id)=>{
    return {
        type:"DELETE_LEAGUE",
        payload:{id},
    }
}