import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

// Listen for greet event
myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

// Listen for exit event
myEmitter.on('exit', () => {
    console.log("Exiting the program...");
});

// Trigger events
myEmitter.emit('greet');
myEmitter.emit('exit');

// output 

// Hello! Welcome to Node.js
// Exiting the program...