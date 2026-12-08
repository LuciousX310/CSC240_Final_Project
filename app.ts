// const fs = require('node:fs');

import * as fs from 'fs';


console.log('Hello world');


const content: string = fs.readFileSync('data.txt', 'utf8');
const lines: string[] = content.split(/\r?\n/);

//let values: string[];
let size = lines.length;
for (let entry of lines) {
    let vals: string[] = content.split("|");
    for (let secondentry of vals) {
        let newVal = secondentry.trim();
        //console.log(newVal + " - " + newVal.length);
        //console.log()
        
    }
    
    //console.log(values + " - " + entry.length);

    //console.log(entry.length);
    console.log(vals.length);
}
