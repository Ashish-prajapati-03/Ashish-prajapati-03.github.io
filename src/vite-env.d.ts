/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional endpoint that accepts { name, email, subject, message } as JSON. */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
