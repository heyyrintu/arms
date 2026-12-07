import "server-only";

export function getTallyEnquiry() {
  const id = process.env.TALLY_ENQUIRY_FORM_ID?.trim();
  if (process.env.ARMS_PRIVATE_STAGING === "true" || !id || !/^[a-z0-9]+$/i.test(id)) {
    return null;
  }

  return {
    embedUrl: `https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`,
    formUrl: `https://tally.so/r/${id}`,
  };
}
