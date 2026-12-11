import { EventEmitter } from 'events';

const button = new EventEmitter();

// Simulating button click
button.on('click', () => {
    console.log("Button clicked!");
});

// Simulating mouse over
button.on('mouseover', () => {
    console.log("Mouse is over the button!");
});

// Trigger events
button.emit('click');
button.emit('mouseover');

// output

// Button clicked!
// Mouse is over the button!