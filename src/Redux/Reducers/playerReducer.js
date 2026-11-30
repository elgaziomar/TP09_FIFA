const initialState = [
  {
    id: 1,
    name: "Erling Haaland",
    country: "Norvège",
    position: "Attaquant",
    clubId: 1,
    age: 25,
    number: 9,
    photo: "/images/players/haaland.jpeg",
  },
  {
    id: 2,
    name: "Phil Foden",
    country: "Angleterre",
    position: "Milieu",
    clubId: 1,
    age: 25,
    number: 47,
    photo: "/images/players/foden.webp",
  },
  {
    id: 3,
    name: "Bukayo Saka",
    country: "Angleterre",
    position: "Attaquant",
    clubId: 2,
    age: 24,
    number: 7,
    photo: "/images/players/saka.jpg",
  },
  {
    id: 4,
    name: "Jude Bellingham",
    country: "Angleterre",
    position: "Milieu",
    clubId: 3,
    age: 22,
    number: 5,
    photo: "/images/players/bellingham.jpg",
  },
  {
    id: 5,
    name: "Lamine Yamal",
    country: "Espagne",
    position: "Attaquant",
    clubId: 4,
    age: 18,
    number: 19,
    photo: "/images/players/yamal.jpg",
  },
  {
    id: 6,
    name: "Yahia Attiyat Allah",
    country: "Maroc",
    position: "Défenseur",
    clubId: 5,
    age: 31,
    number: 25,
    photo: "/images/players/attiyat.webp",
  },
  {
    id: 7,
    name: "Rafael Leão",
    country: "Portugal",
    position: "Attaquant",
    clubId: 7,
    age: 26,
    number: 10,
    photo: "/images/players/leao.png",
  },{
    id: 8,
    name: "Faghloumy",
    country: "Maroc",
    position: "Attaquant",
    clubId: 3,
    age: 20,
    number: 99,
    photo: "/images/players/faghloumy.jpeg",
  }
];
function playerReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_PLAYER":
      return [...state, action.payload];
    case "UPDATE_PLAYER":
      return state.map((player) =>
        String(player.id) === String(action.payload.id)
          ? { ...player, ...action.payload }
          : player,
      );
    case "DELETE_PLAYER":
      return state.filter((player) => player.id !== action.payload.id);
    default:
      return state;
  }
}
export default playerReducer;
