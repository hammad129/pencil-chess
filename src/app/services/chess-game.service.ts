import { Injectable } from '@angular/core';

interface GameState {
  fen: string;
  moveHistory: string[];
  currentPlayer: 'white' | 'black';
}

@Injectable({
  providedIn: 'root'
})
export class ChessGameService {
  private storageKey = 'chessGameState';

  saveGame(state: GameState): void {
    localStorage.setItem(this.storageKey, JSON.stringify(state));
  }

  loadGame(): GameState | null {
    const savedState = localStorage.getItem(this.storageKey);
    return savedState ? JSON.parse(savedState) : null;
  }

  clearGame(): void {
    localStorage.removeItem(this.storageKey);
  }
}