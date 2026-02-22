import { WebrtcProvider } from 'y-webrtc'
import * as Y from 'yjs';
import wrtc from "@roamhq/wrtc";

function calculateMax(yCount: Y.Map<number>) {
  let max = 0;
  for (const value of Array.from(yCount.values())) {
    if (typeof value !== 'number') continue;
    if (value > max) {
      max = value;
    }
  }
  return max;
}

export function setupCounter(element: HTMLButtonElement) {
  const yDoc = new Y.Doc();
  console.log("client id", yDoc.clientID);
  new WebrtcProvider('b', yDoc, { 
    password: 'b', signaling: ['ws://localhost:4444'], 
    peerOpts: { wrtc: wrtc } 
  });
  const yCount = yDoc.getMap<number>("counter");

  yCount.observeDeep(() => {
    console.log("yCount changed:", yCount.toJSON());
    setCounter(calculateMax(yCount));
  });

  const setCounter = (count: number) => {
    element.innerHTML = `count is ${count}`
  }
  element.addEventListener('click', () => {
    const clientId = yDoc.clientID.toString();
    const max = calculateMax(yCount);
    yCount.set(clientId, max + 1)
  });
  setCounter(calculateMax(yCount));
}




