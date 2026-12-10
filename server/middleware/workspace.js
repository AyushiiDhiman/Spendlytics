// Replaces JWT auth. Each browser generates a random workspace id and sends it
// in the `x-workspace-id` header; every query is scoped to it.
// NOTE: this is isolation by an unguessable id, not authentication.
const ID_PATTERN = /^[a-zA-Z0-9-]{16,64}$/;

export const workspace = (req, res, next) => {
  const id = req.headers["x-workspace-id"];
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    return res.status(400).json({ message: "Missing or invalid workspace id" });
  }
  req.workspaceId = id;
  next();
};
