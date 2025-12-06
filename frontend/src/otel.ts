import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { ZoneContextManager } from '@opentelemetry/context-zone';
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { FetchInstrumentation } from '@opentelemetry/instrumentation-fetch';
import { Resource } from '@opentelemetry/resources';
import { SEMRESATTRS_SERVICE_NAME } from '@opentelemetry/semantic-conventions';

const exporter = new OTLPTraceExporter({
    url: 'http://localhost:4318/v1/traces',
});

const provider = new WebTracerProvider({
    // Resource creation is causing bundling issues in Next.js
    // resource: new Resource({...}),
    spanProcessors: [
        new SimpleSpanProcessor(exporter),
    ],
});

// provider.addSpanProcessor(new SimpleSpanProcessor(exporter));

provider.register({
    contextManager: new ZoneContextManager(),
});

registerInstrumentations({
    instrumentations: [
        new FetchInstrumentation({
            propagateTraceHeaderCorsUrls: [
                /localhost:8000.*/,
            ],
        }),
    ],
});

export const tracer = provider.getTracer('talkdocs2-frontend');
