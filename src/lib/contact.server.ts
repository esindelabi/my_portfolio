export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export const validateContactForm = (data: ContactFormData): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  if (!data.name.trim()) {
    errors.name = 'Le nom est requis'
  }

  if (!data.email.trim()) {
    errors.email = 'L\'email est requis'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'L\'email n\'est pas valide'
  }

  if (!data.subject.trim()) {
    errors.subject = 'Le sujet est requis'
  }

  if (!data.message.trim()) {
    errors.message = 'Le message est requis'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch('https://formspree.io/f/xgvnlrqz', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (response.ok) {
      return {
        success: true,
        message: 'Votre message a été envoyé avec succès !',
      }
    } else {
      return {
        success: false,
        message: 'Une erreur est survenue lors de l\'envoi du message.',
      }
    }
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error)
    return {
      success: false,
      message: 'Une erreur de connexion est survenue. Veuillez réessayer.',
    }
  }
}