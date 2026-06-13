import { EditorConfigurationSchema, TEditorConfiguration } from '../documents/editor/core';

import EMPTY_EMAIL_MESSAGE from './sample/empty-email-message';
import ONE_TIME_PASSCODE from './sample/one-time-passcode';
import ORDER_ECOMMERCE from './sample/order-ecommerce';
import POST_METRICS_REPORT from './sample/post-metrics-report';
import RESERVATION_REMINDER from './sample/reservation-reminder';
import RESET_PASSWORD from './sample/reset-password';
import RESPOND_TO_MESSAGE from './sample/respond-to-message';
import SUBSCRIPTION_RECEIPT from './sample/subscription-receipt';
import WELCOME from './sample/welcome';

export type ConfigurationError =
  | { kind: 'decode-base64'; message: string }
  | { kind: 'decode-uri'; message: string }
  | { kind: 'parse-json'; message: string }
  | { kind: 'invalid-schema'; message: string };

export type GetConfigurationResult = {
  document: TEditorConfiguration;
  error: ConfigurationError | null;
};

const SAMPLE_MAP: Record<string, TEditorConfiguration> = {
  welcome: WELCOME,
  'one-time-password': ONE_TIME_PASSCODE,
  'order-ecomerce': ORDER_ECOMMERCE,
  'post-metrics-report': POST_METRICS_REPORT,
  'reservation-reminder': RESERVATION_REMINDER,
  'reset-password': RESET_PASSWORD,
  'respond-to-message': RESPOND_TO_MESSAGE,
  'subscription-receipt': SUBSCRIPTION_RECEIPT,
};

function ok(document: TEditorConfiguration): GetConfigurationResult {
  return { document, error: null };
}

function err(error: ConfigurationError): GetConfigurationResult {
  return { document: EMPTY_EMAIL_MESSAGE, error };
}

export default function getConfiguration(template: string): GetConfigurationResult {
  if (template.startsWith('#sample/')) {
    const sampleName = template.replace('#sample/', '');
    const sample = SAMPLE_MAP[sampleName];
    if (sample) {
      return ok(sample);
    }
    // Unknown sample name — fall through to empty
    return ok(EMPTY_EMAIL_MESSAGE);
  }

  if (template.startsWith('#code/')) {
    const encodedString = template.replace('#code/', '');

    if (encodedString.length === 0) {
      return err({
        kind: 'decode-base64',
        message: 'Shared content link is empty — nothing to decode.',
      });
    }

    // Step 1: base64 decode
    let binaryString: string;
    try {
      binaryString = atob(encodedString);
    } catch {
      return err({
        kind: 'decode-base64',
        message:
          'Failed to decode shared content: the link appears to be corrupted or truncated (invalid base64).',
      });
    }

    // Step 2: URI component decode
    let configurationString: string;
    try {
      configurationString = decodeURIComponent(binaryString);
    } catch {
      return err({
        kind: 'decode-uri',
        message:
          'Failed to decode shared content: the link contains invalid encoded characters.',
      });
    }

    // Step 3: JSON parse
    let parsed: unknown;
    try {
      parsed = JSON.parse(configurationString);
    } catch {
      return err({
        kind: 'parse-json',
        message:
          'Failed to load shared content: the data is not valid JSON.',
      });
    }

    // Step 4: Schema validation
    const validationResult = EditorConfigurationSchema.safeParse(parsed);
    if (!validationResult.success) {
      return err({
        kind: 'invalid-schema',
        message:
          'Failed to load shared content: the template structure does not match the expected format.',
      });
    }

    return ok(validationResult.data);
  }

  // Empty hash or unrecognized prefix — return default
  return ok(EMPTY_EMAIL_MESSAGE);
}
