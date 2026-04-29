import * as dotenv from 'dotenv';
dotenv.config();

export const BASE_URL = process.env.BASE_URL ?? 'http://13.235.19.138:8080/';
export const BROWSER = process.env.BROWSER ?? 'chromium';
export const HEADLESS = process.env.HEADLESS !== 'true';
export const SLOW_MO = parseInt(process.env.SLOW_MO ?? '0', 10);
export const DEFAULT_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT ?? '30000', 10);
export const SCREENSHOT_ON_FAILURE = process.env.SCREENSHOT_ON_FAILURE !== 'false';
