const initialState=[
                    { id: 1, name: "Manchester City", country: "Angleterre", leagueId: 1, logo: "/images/clubs/city.svg", color: "#6CABDD" },
                    { id: 2, name: "Arsenal", country: "Angleterre", leagueId: 1, logo: "/images/clubs/arsenal.png", color: "#EF0107" },
                    { id: 3, name: "Real Madrid", country: "Espagne", leagueId: 2, logo: "/images/clubs/real.svg", color: "#FEBE10" },
                    { id: 4, name: "FC Barcelona", country: "Espagne", leagueId: 2, logo: "/images/clubs/fcb.png", color: "#A50044" },
                    { id: 5, name: "Wydad AC", country: "Maroc", leagueId: 3, logo: "/images/clubs/wydad.svg", color: "#E30613" },
                    { id: 6, name: "Raja CA", country: "Maroc", leagueId: 3, logo: "/images/clubs/raja.jpeg", color: "#008D36" },
                    { id: 7, name: "AC Milan", country: "Italie", leagueId: 4, logo: "/images/clubs/milan.svg", color: "#FB090B" }
                    ]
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