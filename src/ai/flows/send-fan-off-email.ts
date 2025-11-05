'use server';

/**
 * @fileOverview A flow for sending an email notification when the fan is turned off.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import nodemailer from 'nodemailer';

export const sendFanOffEmailFlow = ai.defineFlow(
  {
    name: 'sendFanOffEmailFlow',
    inputSchema: z.void(),
    outputSchema: z.void(),
  },
  async () => {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'EcoCaretaker: Fan Automatically Turned Off',
      text: 'The fan was running while the room was empty, so I turned it off to save energy.',
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Fan off email sent.');
    } catch (error) {
      console.error('Error sending email:', error);
      // We don't want to block the main flow if email fails, so we just log the error.
    }
  }
);
