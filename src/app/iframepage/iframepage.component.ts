// import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
// import { NgxChessBoardView } from 'ngx-chess-board';
// import { ChessGameService } from '../services/chess-game.service';
// import { GameState } from '../models/game-state.model';

// @Component({
//   selector: 'app-iframepage',
//   templateUrl: './iframepage.component.html',
//   styleUrls: ['./iframepage.component.scss']
// })
// export class IframepageComponent implements OnInit, OnDestroy {
//   @ViewChild('board', { static: false }) board!: NgxChessBoardView;
//   player: 'white' | 'black' = 'white';
//   isDisabled = false;

//   constructor(private chessGameService: ChessGameService) {}

//   ngOnInit(): void {
//     this.player = new URLSearchParams(window.location.search).get('player') as 'white' | 'black' || 'white';
//     this.loadGameState();
//     window.addEventListener('message', this.handleIncomingMessage.bind(this));
//   }

//   ngOnDestroy(): void {
//     window.removeEventListener('message', this.handleIncomingMessage.bind(this));
//   }

//   handleIncomingMessage(event: MessageEvent) {
//     if (event.data.type === 'updateChessMove' && event.data.player === this.player) {
//       this.board.move(event.data.move);
//       this.updateGameState();
//       this.isDisabled = this.player === 'white' ? false : true;
//     }
//   }

//   onMove() {
//     const move = this.board.getMoveHistory().pop();
//     if (move) {
//       parent.postMessage({
//         type: 'chessMove',
//         move: move,
//         player: this.player
//       }, '*');
//       this.isDisabled = true;
//       this.updateGameState();
//     }
//   }

//   private loadGameState() {
//     const savedState = this.chessGameService.loadGame();
//     if (savedState && this.board) {
//       this.board.setFEN(savedState.fen);
//     }
//   }

//   private updateGameState() {
//     if (this.board) {
//       const moveHistory = this.board.getMoveHistory().map(move => 
//         typeof move === 'string' ? move : move.move
//       );
      
//       const gameState: GameState = {
//         fen: this.board.getFEN(),
//         moveHistory: moveHistory,
//         currentPlayer: this.player
//       };
//       this.chessGameService.saveGame(gameState);
//     }
//   }
// }



import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { NgxChessBoardView } from 'ngx-chess-board';
import { ChessGameService } from '../services/chess-game.service';
import { GameState } from '../models/game-state.model';

// Add these type declarations
declare const window: Window;
declare const parent: Window;
declare const URLSearchParams: {
  new(urlSearchParams?: string): URLSearchParams;
  prototype: URLSearchParams;
};

@Component({
  selector: 'app-iframepage',
  templateUrl: './iframepage.component.html',
  styleUrls: ['./iframepage.component.scss']
})
export class IframepageComponent implements OnInit, OnDestroy {
  @ViewChild('board', { static: false }) board!: NgxChessBoardView;
  player: 'white' | 'black' = 'white';
  isDisabled = false;

  constructor(private chessGameService: ChessGameService) {}

  ngOnInit(): void {
    this.player = new URLSearchParams(window.location.search).get('player') as 'white' | 'black' || 'white';
    this.loadGameState();
    window.addEventListener('message', this.handleIncomingMessage.bind(this));
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.handleIncomingMessage.bind(this));
  }

  handleIncomingMessage(event: MessageEvent) {
    if (event.data.type === 'updateChessMove' && event.data.player === this.player) {
      this.board.move(event.data.move);
      this.updateGameState();
      this.isDisabled = this.player === 'white' ? false : true;
    }
  }

  onMove() {
    const move = this.board.getMoveHistory().pop();
    if (move) {
      parent.postMessage({
        type: 'chessMove',
        move: move,
        player: this.player
      }, '*');
      this.isDisabled = true;
      this.updateGameState();
    }
  }

  private loadGameState() {
    const savedState = this.chessGameService.loadGame();
    if (savedState && this.board) {
      this.board.setFEN(savedState.fen);
    }
  }

  private updateGameState() {
    if (this.board) {
      const moveHistory = this.board.getMoveHistory().map((move: any) => 
        typeof move === 'string' ? move : move.move
      );
      
      const gameState: GameState = {
        fen: this.board.getFEN(),
        moveHistory: moveHistory,
        currentPlayer: this.player
      };
      this.chessGameService.saveGame(gameState);
    }
  }
}