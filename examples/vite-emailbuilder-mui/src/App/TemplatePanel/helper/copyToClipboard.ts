// Copies text to the clipboard, returning whether the copy succeeded.
//
// Prefers the async Clipboard API (only available in secure contexts) and falls
// back to a temporary <textarea> + document.execCommand('copy') for browsers
// that do not support it or when the page is not served over a secure context.
export default async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // The Clipboard API can reject (permissions, lost user gesture, ...).
      // Fall through to the legacy approach below.
    }
  }
  return copyUsingExecCommand(text);
}

function copyUsingExecCommand(text: string): boolean {
  const textArea = window.document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  // Keep the element out of the way and prevent it from scrolling the page.
  textArea.style.position = 'fixed';
  textArea.style.top = '0';
  textArea.style.left = '0';
  textArea.style.width = '1px';
  textArea.style.height = '1px';
  textArea.style.padding = '0';
  textArea.style.opacity = '0';

  window.document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  let succeeded = false;
  try {
    succeeded = window.document.execCommand('copy');
  } catch {
    succeeded = false;
  } finally {
    window.document.body.removeChild(textArea);
  }
  return succeeded;
}
