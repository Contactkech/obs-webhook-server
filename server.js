const express = require('express');
const { OBSWebSocket } = require('obs-websocket-js');
const app = express();
const port = 8080;
const obs = new OBSWebSocket();
async function connectOBS() {
 try {
   await obs.connect('ws://127.0.0.1:4455', 'Kech25@25'); // Vervang dit wachtwoord als nodig
   console.log('Verbonden met OBS');
 } catch (error) {
   console.error('Fout bij verbinden met OBS:', error);
 }
}
connectOBS();
app.use(express.json());
app.post('/trigger', async (req, res) => {
 try {
   await obs.call('SetSceneItemEnabled', {
     sceneName: 'Effectscene',
     sceneItemId: 2,
     sceneItemEnabled: true
   });
   await obs.call('SetSceneItemEnabled', {
     sceneName: 'Effectscene',
     sceneItemId: 3,
     sceneItemEnabled: true
   });
   setTimeout(async () => {
     await obs.call('SetSceneItemEnabled', {
       sceneName: 'Effectscene',
       sceneItemId: 2,
       sceneItemEnabled: false
     });
     await obs.call('SetSceneItemEnabled', {
       sceneName: 'Effectscene',
       sceneItemId: 3,
       sceneItemEnabled: false
     });
   }, 4000);
   res.sendStatus(200);
 } catch (error) {
   console.error('Fout tijdens trigger:', error);
   res.sendStatus(500);
 }
});
app.listen(port, () => {
 console.log(`Webhook-server draait op http://localhost:${port}`);
});