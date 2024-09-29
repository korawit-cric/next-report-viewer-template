
export const getTitleFromPath = (path: string) => {
  return path
    .replace(/-/g, ' ') // Replace dashes with spaces
    .replace(/\//g, '') // Remove slashes
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize the first letter of each word
};