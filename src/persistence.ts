export function getPersistenceSettings(isBuild: boolean, requestedMode: unknown) {
  if (!isBuild || !requestedMode || requestedMode === "local") {
    return {
      mode: "local",
      storageKey: "ciegaslin-tournament-state-dev-v1",
    } as const;
  }

  return {
    mode: requestedMode === "supabase" ? "supabase" : "invalid",
    storageKey: "ciegaslin-tournament-state-v1",
  } as const;
}
