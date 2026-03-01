/**
 * Link Checker Script
 * Validates all external links in the legal content
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to extract URLs from text
function extractUrls(text) {
  const urlRegex = /(https?:\/\/[^\s"')<]+)/g;
  return text.match(urlRegex) || [];
}

// Function to recursively search for URLs in files
function findUrlsInDirectory(dir, extensions = ['.ts', '.tsx', '.js', '.jsx']) {
  const urls = new Set();
  
  function searchDir(currentDir) {
    const files = fs.readdirSync(currentDir);
    
    for (const file of files) {
      const fullPath = path.join(currentDir, file);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !file.includes('node_modules') && !file.includes('.git')) {
        searchDir(fullPath);
      } else if (stat.isFile() && extensions.some(ext => file.endsWith(ext))) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        const foundUrls = extractUrls(content);
        foundUrls.forEach(url => urls.add(url));
      }
    }
  }
  
  searchDir(dir);
  return Array.from(urls);
}

// Main execution
const projectRoot = path.resolve(__dirname, '..');
const urls = findUrlsInDirectory(projectRoot);

console.log(`Found ${urls.length} unique URLs in the codebase:\n`);

// Group URLs by domain
const urlsByDomain = {};
urls.forEach(url => {
  try {
    const domain = new URL(url).hostname;
    if (!urlsByDomain[domain]) {
      urlsByDomain[domain] = [];
    }
    urlsByDomain[domain].push(url);
  } catch (e) {
    console.warn(`Invalid URL: ${url}`);
  }
});

// Display results
Object.keys(urlsByDomain).sort().forEach(domain => {
  console.log(`\n${domain} (${urlsByDomain[domain].length} links):`);
  urlsByDomain[domain].forEach(url => {
    console.log(`  - ${url}`);
  });
});

console.log(`\n\nTotal: ${urls.length} unique URLs across ${Object.keys(urlsByDomain).length} domains`);
console.log('\nNote: Manual verification of these links is recommended to ensure they are still active.');
