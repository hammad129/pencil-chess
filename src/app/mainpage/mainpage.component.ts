import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.component.html',
  styleUrls: ['./mainpage.component.scss']
})
export class MainpageComponent implements OnInit {
  iframe1Url = '/iframepage?player=white';
  iframe2Url = '/iframepage?player=black';

  ngOnInit(): void {
    window.addEventListener('message', this.handleMessage.bind(this));
  }

  handleMessage(event: MessageEvent) {
    if (event.data.type === 'chessMove') {
      const targetIframe = event.data.player === 'white' ? 
        document.getElementById('iframe2') as HTMLIFrameElement : 
        document.getElementById('iframe1') as HTMLIFrameElement;
      
      if (targetIframe?.contentWindow) {
        targetIframe.contentWindow.postMessage({
          type: 'updateChessMove',
          move: event.data.move,
          player: event.data.player === 'white' ? 'black' : 'white'
        }, '*');
      }
    }
  }
}