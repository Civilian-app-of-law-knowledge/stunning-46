/**
 * Accessibility Utilities
 * Provides helper functions for consistent accessibility across the app
 */

import type { AccessibilityRole } from 'react-native';

export interface AccessibilityProps {
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: AccessibilityRole;
  accessible?: boolean;
  accessibilityState?: {
    disabled?: boolean;
    selected?: boolean;
    checked?: boolean;
    busy?: boolean;
    expanded?: boolean;
  };
}

/**
 * Get accessibility props for a button
 */
export function getButtonA11yProps(
  label: string,
  options?: {
    hint?: string;
    disabled?: boolean;
  }
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityLabel: label,
    accessibilityHint: options?.hint,
    accessibilityState: {
      disabled: options?.disabled || false,
    },
  };
}

/**
 * Get accessibility props for a link
 */
export function getLinkA11yProps(
  label: string,
  options?: {
    hint?: string;
    external?: boolean;
  }
): AccessibilityProps {
  const hint = options?.hint || (options?.external ? 'Opens in external browser' : 'Navigates to new screen');
  
  return {
    accessible: true,
    accessibilityRole: 'link',
    accessibilityLabel: label,
    accessibilityHint: hint,
  };
}

/**
 * Get accessibility props for a text input
 */
export function getTextInputA11yProps(
  label: string,
  options?: {
    hint?: string;
    required?: boolean;
    invalid?: boolean;
  }
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityLabel: label + (options?.required ? ' (required)' : ''),
    accessibilityHint: options?.hint,
    accessibilityState: {
      disabled: false,
    },
  };
}

/**
 * Get accessibility props for a heading
 */
export function getHeadingA11yProps(
  text: string,
  level: 1 | 2 | 3 | 4 | 5 | 6 = 1
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'header',
    accessibilityLabel: text,
  };
}

/**
 * Get accessibility props for a list item
 */
export function getListItemA11yProps(
  label: string,
  options?: {
    position?: number;
    total?: number;
  }
): AccessibilityProps {
  const positionText = options?.position && options?.total 
    ? ` ${options.position} of ${options.total}`
    : '';
  
  return {
    accessible: true,
    accessibilityLabel: label + positionText,
  };
}

/**
 * Get accessibility props for a collapsible/expandable section
 */
export function getCollapsibleA11yProps(
  title: string,
  isExpanded: boolean
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'button',
    accessibilityLabel: title,
    accessibilityHint: isExpanded ? 'Double tap to collapse' : 'Double tap to expand',
    accessibilityState: {
      expanded: isExpanded,
    },
  };
}

/**
 * Get accessibility props for an image
 */
export function getImageA11yProps(
  altText: string,
  decorative: boolean = false
): AccessibilityProps {
  if (decorative) {
    return {
      accessible: false,
    };
  }
  
  return {
    accessible: true,
    accessibilityRole: 'image',
    accessibilityLabel: altText,
  };
}

/**
 * Get accessibility props for a checkbox
 */
export function getCheckboxA11yProps(
  label: string,
  checked: boolean,
  disabled: boolean = false
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'checkbox',
    accessibilityLabel: label,
    accessibilityState: {
      checked,
      disabled,
    },
  };
}

/**
 * Get accessibility props for a radio button
 */
export function getRadioA11yProps(
  label: string,
  selected: boolean,
  disabled: boolean = false
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'radio',
    accessibilityLabel: label,
    accessibilityState: {
      selected,
      disabled,
    },
  };
}

/**
 * Get accessibility props for a tab
 */
export function getTabA11yProps(
  label: string,
  selected: boolean,
  index: number,
  total: number
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityRole: 'tab',
    accessibilityLabel: `${label}, tab ${index + 1} of ${total}`,
    accessibilityState: {
      selected,
    },
  };
}

/**
 * Get accessibility props for loading/busy states
 */
export function getLoadingA11yProps(
  message: string = 'Loading'
): AccessibilityProps {
  return {
    accessible: true,
    accessibilityLabel: message,
    accessibilityState: {
      busy: true,
    },
  };
}

/**
 * Announce to screen reader (for dynamic updates)
 */
export function announceForAccessibility(message: string) {
  // This would use AccessibilityInfo.announceForAccessibility in React Native
  // For web, we can use aria-live regions
  if (typeof window !== 'undefined') {
    // Create temporary aria-live region for announcement
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }
}
