/**
 * Joins conditional class names into a single string, skipping
 * falsy values (false, null, undefined, empty string).
 *
 * Usage: cn('btn', isActive && 'btn-active', className)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
