export interface GameState {
    fen: string;
    moveHistory: string[];
    currentPlayer: 'white' | 'black';
    // Add any other properties you need
}