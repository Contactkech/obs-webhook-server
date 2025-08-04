const { OBSWebSocket } = require('obs-websocket-js');
const obs = new OBSWebSocket();
async function getSceneItems() {
 try {
   await obs.connect('ws://127.0.0.1:4455', 'Kech25@25'); // wachtwoord aanpassen indien nodig
   const { sceneItems } = await obs.call('GetSceneItemList', {
     sceneName: 'Effectscene'
   });
   console.log('Scene items in Effectscene:');
   sceneItems.forEach(item => {
     console.log(`Name: ${item.sourceName}, ID: ${item.sceneItemId}`);
   });
   await obs.disconnect();
 } catch (error) {
   console.error('Fout:', error);
 }
}
getSceneItems();