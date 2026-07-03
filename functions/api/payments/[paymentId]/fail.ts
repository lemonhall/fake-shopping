import { failure, jsonResponse } from "../../../../src/lib/http";

export const onRequestPost: PagesFunction = async () => {
  return jsonResponse(failure(501, "not_implemented", "Fake payment failure is not wired in v1 UI."));
};
