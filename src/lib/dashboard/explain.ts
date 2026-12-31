import type { Failure } from './types';

const sentences: Record<string, string> = {
  invalid: 'Please check the marked fields.',
  login_refused: 'That did not match. Check the email, the password and the newest code from your app.',
  too_many_tries: 'Too many tries. Please wait 15 minutes and try again.',
  invite_gone: 'This link was used already, or it is older than 48 hours. Ask an owner for a new one.',
  owners_only: 'Only owners can do this.',
  not_yourself: 'You cannot change this for yourself. Ask another owner.',
  no_mail: 'Email is not set up yet, so nothing was sent. Add the SMTP lines in backend/.env first.',
  mail_failed: 'The mail server refused the email, so nothing was sent. Please try again, or answer from your own mailbox.',
  too_large: 'That is too big. Pictures can be up to 8 MB.',
  not_found: 'This is not here any more. Someone may have removed it.',
  offline: 'The backend did not answer. Please try again in a moment.',
};

export const explain = ({ error, fields }: Failure) => (error === 'invalid' && fields?.form) || sentences[error] || 'Something went wrong. Please try again.';
