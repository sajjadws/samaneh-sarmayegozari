import { z } from "zod";

export const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9]+$/;

export const zTrimmed = z.string().trim();
