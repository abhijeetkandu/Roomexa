const fs = require('fs');
const path = require('path');

const dirs = [
  'src/api',
  'src/assets/fonts',
  'src/assets/icons',
  'src/components/common',
  'src/components/hotel',
  'src/components/room',
  'src/components/booking',
  'src/components/payment',
  'src/components/review',
  'src/components/admin',
  'src/layouts',
  'src/pages/public',
  'src/pages/user',
  'src/pages/admin',
  'src/routes',
  'src/store',
  'src/hooks',
  'src/types',
  'src/utils',
  'src/constants'
];

dirs.forEach(dir => {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
});

console.log('Directories created');
