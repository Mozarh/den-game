import type { Game } from "./types";

export const mockGames: Game[] = [
    {id: "gta-vi", title: "Grand Theft Auto VI", platform: "PS5", status: 'playing', progress: 48, note:'Очень ждал — теперь играю'},
    {id: "ds2", title: "Death Stranding 2", platform: "PS5", status: 'planned', progress: 0,},
    {id: "calisto", title: "The Callisto Protocol", platform: "PS5", status: 'completed', progress: 100,},
    {id: "eldenRing", title: "Elden Ring", platform: "PS5", status: 'dropped', progress: 10,},
]