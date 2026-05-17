const fs = require('fs');
const path = require('path');

const files = [
  'frontend/src/pages/Dashboard.jsx',
  'frontend/src/pages/CandidateList.jsx',
  'frontend/src/pages/AddCandidate.jsx',
  'frontend/src/pages/JobRequirement.jsx',
  'frontend/src/pages/CandidateDetails.jsx'
];

files.forEach(f => {
  const filePath = path.join(__dirname, f);
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/\$\{import\.meta\.env\.VITE_API_URL \|\| 'http:\/\/localhost:5000\/api'\}/g, "(import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '");
  fs.writeFileSync(filePath, content);
});
console.log('Fixed URLs');
