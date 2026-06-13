import validateJsonStringValue from '../App/TemplatePanel/ImportJson/validateJsonStringValue';
import { TEditorConfiguration } from '../documents/editor/core';

import EMPTY_EMAIL_MESSAGE from './sample/empty-email-message';
import ONE_TIME_PASSCODE from './sample/one-time-passcode';
import ORDER_ECOMMERCE from './sample/order-ecommerce';
import POST_METRICS_REPORT from './sample/post-metrics-report';
import RESERVATION_REMINDER from './sample/reservation-reminder';
import RESET_PASSWORD from './sample/reset-password';
import RESPOND_TO_MESSAGE from './sample/respond-to-message';
import SUBSCRIPTION_RECEIPT from './sample/subscription-receipt';
import WELCOME from './sample/welcome';

/**
 * Result of resolving a URL hash into a document. `error` is non-null only when a
 * `#code/...` share link could not be loaded; in that case `document` is a safe
 * empty fallback so initialization never crashes.
 */
export type TGetConfigurationResult = {
  document: TEditorConfiguration;
  error: string | null;
};

function loaded(document: TEditorConfiguration): TGetConfigurationResult {
  return { document, error: null };
}

function failed(error: string): TGetConfigurationResult {
  return { document: EMPTY_EMAIL_MESSAGE, error };
}

export default function getConfiguration(template: string): TGetConfigurationResult {
  if (template.startsWith('#sample/')) {
    const sampleName = template.replace('#sample/', '');
    switch (sampleName) {
      case 'welcome':
        return loaded(WELCOME);
      case 'one-time-password':
        return loaded(ONE_TIME_PASSCODE);
      case 'order-ecomerce':
        return loaded(ORDER_ECOMMERCE);
      case 'post-metrics-report':
        return loaded(POST_METRICS_REPORT);
      case 'reservation-reminder':
        return loaded(RESERVATION_REMINDER);
      case 'reset-password':
        return loaded(RESET_PASSWORD);
      case 'respond-to-message':
        return loaded(RESPOND_TO_MESSAGE);
      case 'subscription-receipt':
        return loaded(SUBSCRIPTION_RECEIPT);
    }
  }

  if (template.startsWith('#code/')) {
    const encodedString = template.replace('#code/', '');

    // Stage 1 — decode. ShareButton encodes payloads as `btoa(encodeURIComponent(json))`.
    // A truncated, already-decoded, or otherwise non-base64 hash makes `atob` or
    // `decodeURIComponent` throw — this is the line that previously crashed init.
    let jsonString: string;
    try {
      jsonString = decodeURIComponent(atob(encodedString));
    } catch {
      console.error(`Couldn't decode the shared template from the URL hash.`);
      return failed('This shared template could not be loaded because the link looks incomplete or corrupted.');
    }

    // Stages 2 & 3 — JSON parsing vs. schema validation. Delegating to the shared
    // validator lets us tell apart malformed JSON ("Invalid json") from JSON that is
    // not a valid email configuration ("Invalid JSON schema" / 'Missing "root" node').
    // We branch on the absence of `data` (not `error`) so the result type narrows.
    const result = validateJsonStringValue(jsonString);
    if (!result.data) {
      const reason = result.error ?? 'invalid content';
      console.error(`Couldn't load the shared template from the URL hash: ${reason}.`);
      return failed(`This shared template could not be loaded because its content is invalid (${reason}).`);
    }

    return loaded(result.data);
  }

  return loaded(EMPTY_EMAIL_MESSAGE);
}
