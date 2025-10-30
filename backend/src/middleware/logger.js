import morgan from 'morgan';

// Custom token for response time in different colors
morgan.token('colored-status', (req, res) => {
  const status = res.statusCode;
  let color = '\x1b[32m'; // Green for success

  if (status >= 500) {
    color = '\x1b[31m'; // Red for server errors
  } else if (status >= 400) {
    color = '\x1b[33m'; // Yellow for client errors
  }

  return `${color}${status}\x1b[0m`;
});

// Custom format
const customFormat = ':method :url :colored-status :response-time ms - :res[content-length]';

// Request logger middleware
export const requestLogger = morgan(customFormat);

// Custom logging utility
export const logger = {
  info: (message, ...args) => {
    console.log(`\x1b[36m[INFO]\x1b[0m ${message}`, ...args);
  },
  error: (message, ...args) => {
    console.error(`\x1b[31m[ERROR]\x1b[0m ${message}`, ...args);
  },
  success: (message, ...args) => {
    console.log(`\x1b[32m[SUCCESS]\x1b[0m ${message}`, ...args);
  },
  warn: (message, ...args) => {
    console.warn(`\x1b[33m[WARN]\x1b[0m ${message}`, ...args);
  },
};
