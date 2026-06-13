/**
 * Writes text to the system clipboard.
 *
 * Tries the modern Clipboard API first, then falls back to the legacy
 * execCommand('copy') approach so the feature still works in older browsers
 * or insecure contexts.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  // Modern path – available in all evergreen browsers over HTTPS.
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy path.
    }
  }

  // Legacy fallback – create a temporary textarea, select it, execCommand.
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    // Move off-screen so the user never sees it.
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
