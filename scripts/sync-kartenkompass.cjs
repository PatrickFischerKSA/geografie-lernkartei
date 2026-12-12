const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'../kartenkompass');
const data=JSON.parse(fs.readFileSync(path.join(root,'content.json'),'utf8'));
fs.writeFileSync(path.join(root,'content.js'),'window.KOMPASS = '+JSON.stringify(data,null,2)+';\n');
console.log('Kartenkompass Browserdaten synchronisiert.');
