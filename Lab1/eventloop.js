console.log("Start");

process.nextTick(() => {
    console.log("Next Tick");
});

setImmediate(() => {
    console.log("Set Timeout");
},0);

setImmediate(() => {
    console.log("Set Immediate 2");
});
