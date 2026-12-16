const snow = document.getElementById('snow');

for (let i = 0; i < 70; i++) {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.setProperty('--size', `${3 + Math.random() * 10}px`);
  flake.style.setProperty('--opacity', `${0.55 + Math.random() * 0.45}`);
  flake.style.setProperty('--duration', `${9 + Math.random() * 9}s`);
  flake.style.setProperty('--delay', `${-Math.random() * 15}s`);
  flake.style.setProperty('--drift', `${-60 + Math.random() * 120}px`);
  snow.appendChild(flake);
}

// On <user>.github.io/<repo>/, fork this copy so forks of forks join the tree too.
const m = location.hostname.match(/^([^.]+)\.github\.io$/i);
const repo = location.pathname.split('/').filter(Boolean)[0];
if (m && repo) document.getElementById('fork-me').href = `https://github.com/${m[1]}/${repo}/fork`;
