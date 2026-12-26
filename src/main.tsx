// จุดเริ่มของแอป (จาก template ของ Vite)
// CP2: สร้าง const queryClient = new QueryClient() นอก component
//      แล้วครอบ <App /> ด้วย <QueryClientProvider client={queryClient}>
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import App from "./App";

// สร้าง queryClient นอก component
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);