/**
 * Link Validation Utility
 * Validates external links to ensure they are accessible
 */

import { Linking } from 'react-native';

export interface LinkValidationResult {
  url: string;
  isValid: boolean;
  canOpen: boolean;
  error?: string;
}

/**
 * Check if a URL is properly formatted
 */
export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
}

/**
 * Check if a URL can be opened
 */
export async function canOpenUrl(url: string): Promise<boolean> {
  try {
    return await Linking.canOpenURL(url);
  } catch {
    return false;
  }
}

/**
 * Validate a single link
 */
export async function validateLink(url: string): Promise<LinkValidationResult> {
  const result: LinkValidationResult = {
    url,
    isValid: false,
    canOpen: false,
  };

  // Check if URL is valid
  if (!isValidUrl(url)) {
    result.error = 'Invalid URL format';
    return result;
  }

  result.isValid = true;

  // Check if URL can be opened
  try {
    result.canOpen = await canOpenUrl(url);
    if (!result.canOpen) {
      result.error = 'URL cannot be opened on this device';
    }
  } catch (error) {
    result.error = error instanceof Error ? error.message : 'Unknown error';
  }

  return result;
}

/**
 * Validate multiple links
 */
export async function validateLinks(urls: string[]): Promise<LinkValidationResult[]> {
  const promises = urls.map(url => validateLink(url));
  return Promise.all(promises);
}

/**
 * Open a URL with error handling
 */
export async function openUrl(url: string): Promise<boolean> {
  try {
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) {
      console.warn(`Cannot open URL: ${url}`);
      return false;
    }
    
    await Linking.openURL(url);
    return true;
  } catch (error) {
    console.error('Error opening URL:', error);
    return false;
  }
}

/**
 * Get all external links from legal content
 */
export function extractLinksFromContent(content: any): string[] {
  const links: string[] = [];
  
  const extractFromObject = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    
    for (const key in obj) {
      const value = obj[key];
      
      if (typeof value === 'string' && isValidUrl(value)) {
        links.push(value);
      } else if (Array.isArray(value)) {
        value.forEach(extractFromObject);
      } else if (typeof value === 'object') {
        extractFromObject(value);
      }
    }
  };
  
  extractFromObject(content);
  return [...new Set(links)]; // Remove duplicates
}

/**
 * Format a URL for display (truncate if too long)
 */
export function formatUrlForDisplay(url: string, maxLength: number = 50): string {
  if (url.length <= maxLength) return url;
  
  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname.replace('www.', '');
    return `${domain}...`;
  } catch {
    return url.substring(0, maxLength) + '...';
  }
}
