console.log('Script start');

setTimeout(() => {
  console.log('Macrotask: setTimeout');
}, 0);

Promise.resolve().then(() => {
  console.log('Microtask: Promise.then');
});

queueMicrotask(() => {
  console.log('Microtask: queueMicrotask');
});

console.log('Script end');

