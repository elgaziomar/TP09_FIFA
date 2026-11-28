const initialState= [{ id: 1, name: "Manchester City", country: "Angleterre", leagueId: 1 },    
                    { id: 2, name: "Arsenal", country: "Angleterre", leagueId: 1 },     
                    { id: 3, name: "Real Madrid", country: "Espagne", leagueId: 2 },     
                    { id: 4, name: "FC Barcelona", country: "Espagne", leagueId: 2 },     
                    { id: 5, name: "Wydad AC", country: "Maroc", leagueId: 3 },
                    { id: 6, name: "Raja CA", country: "Maroc", leagueId: 3 },     
                    { id: 7, name: "AC Milan", country: "Italie", leagueId: 4 }] 
function clubReducer(state=initialState,action){
    switch(action.type){
         case "ADD_CLUB":
            return [...state,action.payload];
        case "UPDATE_CLUB":
            return state.map((club)=>club.id===action.payload.id ? action.payload : club);
        case "DELETE_CLUB":
            return state.filter((club)=>club.id!==action.payload.id);
        default:
            return state
    }
}
export default clubReducer