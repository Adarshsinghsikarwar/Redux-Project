
export const formatPrice = (price) => `$${Number(price).toFixed(2)}`;


export const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
