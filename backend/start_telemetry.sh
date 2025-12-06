#!/bin/bash

# Activate conda environment
source /Users/arjungupta/miniconda3/etc/profile.d/conda.sh
conda activate test

# Set OpenTelemetry Environment Variables
export OTEL_SERVICE_NAME=talkdocs2-backend
export OTEL_TRACES_EXPORTER=otlp
export OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
export OTEL_PYTHON_LOGGING_AUTO_INSTRUMENTATION_ENABLED=true
export DISABLE_NEURAL_RERANK=true

# Run with auto-instrumentation
opentelemetry-instrument \
    --traces_exporter otlp \
    --metrics_exporter none \
    --service_name talkdocs2-backend \
    python main.py
