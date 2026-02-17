"use client";

import { Toaster as Sonner, ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        style: {
          background: '#1C2120',
          color: '#DFFF32',
          border: '1px solid rgba(223, 255, 50, 0.2)',
          borderRadius: '16px',
          fontSize: '14px',
          fontWeight: '500',
        },
        className: 'toast-custom',
      }}
      style={
        {
          "--normal-bg": "#1C2120",
          "--normal-text": "#DFFF32",
          "--normal-border": "rgba(223, 255, 50, 0.2)",
          "--success-bg": "#1C2120",
          "--success-text": "#DFFF32",
          "--success-border": "rgba(223, 255, 50, 0.3)",
          "--error-bg": "#1C2120",
          "--error-text": "#ff6b6b",
          "--error-border": "rgba(255, 107, 107, 0.3)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };