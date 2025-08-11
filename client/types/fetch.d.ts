// Type declaration for extended fetch interface
declare global {
  interface Window {
    fetch: typeof fetch & {
      __original__?: typeof fetch;
    };
  }
}

export {};
