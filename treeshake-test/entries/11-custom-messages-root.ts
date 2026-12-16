// customMessages helper via the root export (Portal: 7 files).
import { customMessages } from "@ixo/impactxclient-sdk";

console.log(customMessages.iid.createVerificationMethod("did:x:1", new Uint8Array(33), "did:x:1"));
