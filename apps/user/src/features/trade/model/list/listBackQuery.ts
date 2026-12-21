export const listBackQuery = (params: URLSearchParams) => {
  const query = new URLSearchParams();
  const from = params.get("from");
  const filter = params.get("filter");

  if (from) query.set("from", from);
  if (filter) query.set("filter", filter);

  return query.toString();
};
