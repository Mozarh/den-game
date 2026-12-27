type GameStatus = 'planned' | 'playing' | 'completed' | 'dropped'

export type Game = {
    id: string;
    title: string;
    platform: string;
    status: GameStatus;
    progress: number;
    note?: string;
}