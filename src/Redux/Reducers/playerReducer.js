const initialState=[{ id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25 },     
                    { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25 },     
                    { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24 },     
                    { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22 },     
                    { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18 },     
                    { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31 },     
                    { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26 }
                    ]
function playerReducer(state=initialState,action){
    switch(action.type){
         case "ADD_PLAYER":
            return [...state,action.payload];
        case "UPDATE_PLAYER":
            return state.map((player)=>player.id===action.payload.id ? action.payload : player);
        case "DELETE_PLAYER":
            return state.filter((player)=>player.id!==action.payload.id);
        default:
            return state  
    }
}
export default playerReducer