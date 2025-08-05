import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {
  constructor() {}

  postMessageToParent(message: any): void {
    parent.postMessage(message, '*');
  }

  postMessageToIframe(iframe: HTMLIFrameElement, message: any): void {
    iframe.contentWindow?.postMessage(message, '*');
  }
}