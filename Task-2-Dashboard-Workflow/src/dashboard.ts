import { SafeStorage } from './storage';


const sessionStore = new SafeStorage('session', 'session');

function login() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('Login successful');
      sessionStore.save({ loggedIn: true });
      resolve(true);
    }, 300);
  });
}

function loadProfile() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('Profile loaded');
      resolve({ name: 'Boss', role: 'Admin' });
    }, 300);
  });
}

function loadDashboard() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('Dashboard loaded');
      resolve({ widgets: 5 });
    }, 300);
  });
}

// Sequential promise chaining
login()
  .then(loadProfile)
  .then(loadDashboard)
  .then(result => {
    console.log('Final dashboard state:', result);
  })
  .catch(err => {
    console.error('Dashboard error:', err);
  });

// AbortController demo
const controller = new AbortController();

setTimeout(() => {
  controller.abort();
  console.log('Operation aborted');
}, 1000);
