// const fs = require('node:fs');

import * as fs from 'fs';

function containsOnlyLetters(input: string): boolean {
    return /^[a-zA-Z]+$/.test(input);
}


function testValidEmail(input: string): boolean {
    if (input.includes("@") && input.length <= 320) {
        let segment: string[] = input.split("@");
        if (segment[0].includes("..") || segment[0].includes("__")) {
            return false;
        } else if (segment[0].length >= 1) {
            let tld: string[] = segment[1].split(".");
            if (tld[tld.length - 1].length >= 2) {
                return true;
            }
        }
    }
    return false;
}


function containsValidEmailLocal(input: string): boolean {
    return /^[a-zA-Z0-9\._-]+$/.test(input);
}

type EmailEndings = ".com" | ".org";



const content: string = fs.readFileSync('data.txt', 'utf8');
const lines: string[] = content.split(/\r?\n/);




//  This gets the input values into an array of arrays: a readable format
let size = lines.length;
let values: string[] = [];
for (let entry of lines) {                      //lines = array of content lines broken up by whitespace; entry = each line in lines
    let vals: string[] = entry.split("|");      //creates vals, splitting entry into segments by |
    let temp: string[] = [];                    //temp array
    for (let secondentry of vals) {             //vals = array of element in a line, secondentry = each element in a line
        let newVal = secondentry.trim();        //newVal is secondentry but with the whitespace removed
        temp.push(newVal);
        /*
        if (newVal.length != 0) {               //checks to make sure newVal has needed information, isn't empty
            temp.push(newVal);                  //adds to temp array each value with no whitespace
        } else {                                //turns the input line into an array
            temp.push("UNDEFINEDDATAENTRY");
        }
        */
    }
    /*
    if (temp.length == 1) {                     //checking to see if it's an empty line, which would be equal to a size 1 array with first value UNDEFINEDDATAENTRY
        if (temp[0] != "UNDEFINEDDATAENTRY") {  //checks to see if the first value is valid (catches malformed entries)
            values.push(temp);
        }
    } else {                                    
        values.push(temp);                      //adds the temp array of an array-ified line to the values array
    }
    */
    values.push(temp); 


}
//console.log(values);

//Cleaning the data
let keep = [];                              //the output array, valid elements will be added
let rejected: string[] = [];
let attendees = 0;
let totalTickets = 0;
let malformed = 0;
let badNames = 0;
let badEmails = 0;
let badTickets = 0;
let duplicates = 0;



let count = 0;
//let rejectMessage = "";
for (let value of values) {
    count++;
    if (value.length != 3) {                            //malformeds
        //console.log(value + " BAD FOR MALFORMED " + count);
        rejected.push(" line " + count + " malformed");
        malformed++;
    } else {
        let name = value[0];
        let email = value[1].toLowerCase();
        let tickets = Number(value[2]);
        if (!containsOnlyLetters(name)) {       //bad names
            //console.log(value + " BAD FOR NAME " + count);
            rejected.push(" line " + count + " bad name");
            badNames++;
        } else if (!testValidEmail(email)) {                //bad emails
            //console.log(value + " BAD FOR EMAIL " + count);
            rejected.push(" line " + count + " bad email");
            badEmails++;
        } else if (((tickets % 1) != 0) || (tickets <= 0)) {      //bad tickets
            //console.log(value + " BAD FOR TICKET " + count);
            rejected.push(" line " + count + " bad ticket");
            badTickets++;
        } else {
            //console.log(value + "!!! good " + count);
            if (keep.length == 0) {
                let tempArr = [name, email, tickets, count];
                keep.push(tempArr);
                attendees++;
                totalTickets = totalTickets + tickets;
            } else {
                let dupe = false;
                for (let person of keep) {
                    //console.log(person[1] + "  vs  " + email);
                    if (person[1].toLowerCase() == email) {
                        dupe = true;
                        //console.log("Found a dupe!");
                        rejected.push(" line " + count + " duplicate");
                        person[2] = person[2] + tickets;
                        duplicates++;
                    }                }
                if (!dupe) {
                    let tempArr = [name, email, tickets, count];
                    keep.push(tempArr);
                    //console.log(keep);
                    attendees++;
                    totalTickets = totalTickets + tickets;
                }
            }
        }
    }
}


//console.log(keep);
let outputKeep = "";
for (let itterate of keep) {
    let temp = itterate[0] + " / " + itterate[1] + " / " + itterate[2] + " (line " + itterate[3] + "), ";
    outputKeep = outputKeep.concat(temp);
}
outputKeep = outputKeep.slice(0, outputKeep.length - 2);
console.log("\nKeep " + outputKeep);

console.log("Rejected:" + rejected);

console.log("\nSummary: " + attendees + " attendees, " + totalTickets + " tickets; malformed " + malformed + ", bad name " + badNames + ", bad email " + badEmails + ", bad tickets " + badTickets + ", duplicate " + duplicates + "\n");








