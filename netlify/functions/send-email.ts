// netlify/functions/send-email.ts
import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
    // Tylko POST requests
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method not allowed" }),
        };
    }

    try {
        const { email, phone, name } = JSON.parse(event.body || "{}");

        // Walidacja
        if (!email || !phone || !name) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Wszystkie pola są wymagane" }),
            };
        }

        const { data, error } = await resend.emails.send({
            from: "Acme <contact@mjminnovations.eu>",
            to: ["contact@mjminnovations.eu"],
            subject: "Email ze strony internetowej",
            html: `<p>${name} chce pogadać <br/> Email: ${email} <br/> Telefon: ${phone} <br/></p>`,
        });

        if (error) {
            console.log("🚀 ~ error:", error);
            return {
                statusCode: 400,
                body: JSON.stringify({ error: error.message }),
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({ success: true, data }),
        };
    } catch (err) {
        console.error("Error:", err);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Wystąpił nieoczekiwany błąd" }),
        };
    }
};