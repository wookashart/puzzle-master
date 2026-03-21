/**
 * Fetches an image from a URL and creates an ObjectURL blob
 */
export async function loadImageFromUrl(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch image from URL');
  }
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

/**
 * Reads a File object and creates an ObjectURL
 */
export function loadImageFromFile(file: File): Promise<string> {
  return new Promise((resolve) => {
    // Using ObjectURL is faster than reading as Data URL
    const objectUrl = URL.createObjectURL(file);
    resolve(objectUrl);
  });
}
