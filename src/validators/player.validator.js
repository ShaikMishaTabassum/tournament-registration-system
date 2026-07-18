import { z } from "zod";


export const createPlayerSchema = z.object({

    name: z
        .string()
        .min(2, "Name must contain at least 2 characters"),


    email: z
        .string()
        .email("Invalid email format"),


    country: z
        .string()
        .min(2, "Country is required")

});

