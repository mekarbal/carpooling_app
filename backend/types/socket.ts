import type {} from "socket.io";
declare module "socket.io" {
  interface Socket {
    lang?: string;
    userId?: string;
  }
}
