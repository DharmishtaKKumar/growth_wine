/** @type {import('prettier').Config} */
module.exports = {
  semi: true, // Add semicolons
  singleQuote: true, // Use single quotes
  printWidth: 100, // Line wrap at 100 chars (80 or 100 is common)
  tabWidth: 2, // Two spaces per indentation level
  useTabs: false, // Use spaces instead of tabs
  trailingComma: 'all', // Include trailing commas where valid
  bracketSpacing: true, // Print spaces between brackets
  arrowParens: 'always', // Always include parens in arrow functions
  endOfLine: 'lf', // Use LF for line endings (for UNIX/CI consistency)
  jsxSingleQuote: false, // Use double quotes in JSX (default)
  jsxBracketSameLine: false, // Move the closing `>` of JSX to the next line
};
