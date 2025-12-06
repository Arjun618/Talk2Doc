'use client';

import { useEffect } from 'react';
import '../otel';

export default function OtelProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Tracing initialized via import side-effect
    }, []);
    return <>{children}</>;
}
