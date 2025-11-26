"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return <SonnerToaster position="top-center" toastOptions={{style:{width:"60%" ,height:"5px",borderRadius:"50PX",marginLeft:"40px" ,marginBottom:"20px"},
  }} />;
}