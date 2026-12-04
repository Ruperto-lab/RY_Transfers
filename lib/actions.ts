"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(prevState: any, formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  try {
    await resend.emails.send({
      from: "onboarding@resend.dev", // Cambia esto por tu dominio verificado cuando lo tengas
      to: "rbv4798@gmail.com",    // Tu correo donde recibirás los mensajes
      subject: "Nuevo mensaje desde Ry Transfers",
      text: `Nombre: ${firstName} ${lastName}\nEmail: ${email}\nMensaje: ${message}`,
      html: `<p><strong>Nombre:</strong> ${firstName} ${lastName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Mensaje:</strong><br>${message}</p>`,
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: "Error enviando el mensaje." };
  }
}
