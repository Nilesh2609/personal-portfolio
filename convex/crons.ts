import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

/**
 * Hourly rather than daily: the postcard window is an hour, so this keeps the
 * gap between a hash becoming useless and it being gone down to the same hour.
 */
crons.hourly(
  "expire rate-limit data",
  { minuteUTC: 20 },
  internal.retention.sweep,
);

export default crons;
