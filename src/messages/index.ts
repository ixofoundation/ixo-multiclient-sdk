// `customMessages.x.y` keeps working; every member is an ESM namespace re-export so
// bundlers can drop the members a consumer does not use. See ./namespace.ts.
export * as customMessages from "./namespace";
