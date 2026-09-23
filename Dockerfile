FROM node:20-alpine

# Metadata
LABEL maintainer="future-mcq"
LABEL version="2.0.0"
LABEL description="Future MCQ Generator - Hardened Node.js Container"
LABEL security.hardened="true"

WORKDIR /app

# Copy package manifests
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev --ignore-scripts && \
    chown -R node:node /app

# Copy source code with unprivileged user ownership
COPY --chown=node:node . .

# Switch to non-root user
USER node

# Healthcheck to verify runtime capability
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node -e "process.exit(0)" || exit 1

ENTRYPOINT ["node", "index.js"]
CMD ["sample.pdf"]