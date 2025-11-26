import React from 'react';
import './globals.css'
export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
         <html lang="en" style={{ height: "100vh" }}>
            <body className='h-full'>
                {children}
            </body>
        </html>
    );
}