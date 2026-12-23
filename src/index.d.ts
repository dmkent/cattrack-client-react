/// <reference types="vite/client" />

interface CONFIG {
  API_URI: string;
  VERSION: string;
  BASENAME: string;
}

declare module "ctrack_config" {
  const CONFIG: CONFIG;
  export default CONFIG;
}
