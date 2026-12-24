/// <reference types="astro/client" />
interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly SITE_INDEXABLE?: string;
  readonly RESEND_API_KEY?: string;
  readonly CONTACT_TO_EMAIL?: string;
  readonly CONTACT_FROM_EMAIL?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv; }

declare module 'qrcode' {
  export function toString(text: string, opts?: Record<string, unknown>): Promise<string>;
  export function toFile(path: string, text: string, opts?: Record<string, unknown>): Promise<void>;
  const _default: { toString: typeof toString; toFile: typeof toFile };
  export default _default;
}
