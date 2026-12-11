import assert from "node:assert/strict";
import test from "node:test";
import { getPersistenceSettings } from "./src/persistence.ts";

test("el servidor de desarrollo siempre usa almacenamiento local", () => {
  assert.deepEqual(getPersistenceSettings(false, "supabase"), {
    mode: "local",
    storageKey: "ciegaslin-tournament-state-dev-v1",
  });
});

test("la compilación usa modo local por defecto o si se solicita", () => {
  assert.equal(getPersistenceSettings(true, undefined).mode, "local");
  assert.equal(getPersistenceSettings(true, "local").mode, "local");
});

test("Supabase requiere una selección explícita y conserva la clave de producción", () => {
  assert.deepEqual(getPersistenceSettings(true, "supabase"), {
    mode: "supabase",
    storageKey: "ciegaslin-tournament-state-v1",
  });
  assert.equal(getPersistenceSettings(true, "supabse").mode, "invalid");
});
