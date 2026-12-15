import { createRoot } from "react-dom/client";
import { HeadContent, RouterProvider } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { getRouter } from "./router";
import "./styles.css";

function StaticHead({ children }: { children: ReactNode }) {
  return <><HeadContent />{children}</>;
}

const element = document.getElementById("root");
if (!element) throw new Error("Stonegold application root is missing.");
const router = getRouter();
createRoot(element).render(<RouterProvider router={router} InnerWrap={StaticHead} />);
