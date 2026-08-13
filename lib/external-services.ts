// Cloudinary Integration
export const uploadToCloudinary = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!);

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    const data = await res.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};

// Resend Email Integration
export const sendEmailWithResend = async (
  to: string,
  subject: string,
  html: string
) => {
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'noreply@hsmglobaldiscourse.com',
        to,
        subject,
        html,
      }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Resend email error:', error);
    throw error;
  }
};

// OpenAI Integration for AI Features
export const generateAiContent = async (prompt: string, model: string = 'gpt-3.5-turbo') => {
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    });

    const data = await res.json();
    return data.choices[0]?.message?.content;
  } catch (error) {
    console.error('OpenAI error:', error);
    throw error;
  }
};

// Example AI Features for MUN/Debate/Public Speaking
export const generatePositionPaperOutline = async (topic: string, country: string) => {
  const prompt = `Generate a comprehensive outline for a Model UN position paper for ${country} on the topic "${topic}". Include sections for background, country position, solutions, and conclusion. Format as a structured outline.`;
  return generateAiContent(prompt);
};

export const generateDebateSpeechOutline = async (topic: string, position: string) => {
  const prompt = `Generate a debate speech outline for the ${position} position on "${topic}". Include introduction, main arguments with evidence, counterarguments, and conclusion.`;
  return generateAiContent(prompt);
};

export const generatePublicSpeechTips = async (topic: string) => {
  const prompt = `Provide 10 practical tips for delivering an engaging public speech on the topic "${topic}". Include structure, delivery techniques, and audience engagement strategies.`;
  return generateAiContent(prompt);
};
