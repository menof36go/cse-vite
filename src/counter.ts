import { WebrtcProvider } from 'y-webrtc'
import * as Y from 'yjs';
import wrtc from "@roamhq/wrtc";

function calculateSum(yCount: Y.Map<number>) {
  let sum = 0;
  for (const value of Array.from(yCount.values())) {
    if (typeof value !== 'number') continue;
    sum += value;
  }
  return sum;
}

export function setupCounter(element: HTMLButtonElement) {
  const yDoc = new Y.Doc();
  console.log("client id", yDoc.clientID);
  new WebrtcProvider('a', yDoc, { 
    password: 'b', signaling: ['ws://localhost:4444'], 
    peerOpts: { wrtc: wrtc } 
  });
  const yCount = yDoc.getMap<number>("counter");

  yCount.observeDeep(() => {
    console.log("yCount changed:", yCount.toJSON());
    setCounter(calculateSum(yCount));
  });

  const setCounter = (count: number) => {
    element.innerHTML = `count is ${count}`
  }
  element.addEventListener('click', () => {
    const clientId = yDoc.clientID.toString();
    const oldValue = yCount.get(clientId);
    yCount.set(clientId, (oldValue || 0) + 1)
  });
  setCounter(calculateSum(yCount));
}