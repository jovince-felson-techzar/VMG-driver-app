/** Readable message for a failed API call (backend `{ message, errors }`). */
export const getErrorMessage = error => {
  if (!error?.response) {
    return "Can't reach the server. Check your internet connection and try again.";
  }
  const { message, errors } = error.response.data ?? {};
  return errors?.[0]?.message || message || 'Something went wrong. Please try again.';
};
