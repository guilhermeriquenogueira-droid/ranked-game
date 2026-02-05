// src/components/Contact.tsx
import React from 'react';
import { Button } from '@/components/ui/button';

const Contact: import('react').ReactHTMLElement = () => {
  return (
    <section className="py-20 px-6 text-center">
      <h2 className="text-3xl font-bold mb-6">Contato</h2>
      <p className="text-gray-400 mb-6">📍 Rua Exemplo, 123 • ☎ (11) 99999-9999</p>
      <Button className="bg-gold text-black hover:bg-goldLight">
        Falar no WhatsApp
      </Button>
    </section>
  );
};

export default Contact;

// Smooth scroll para botão Hero
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Efeito simples de carrossel para depoimentos (opcional)
const testimonials = document.querySelectorAll('.testimonial');
let currentIndex = 0;

setInterval(() => {
  testimonials.forEach((t, i) => {
    t.style.display = i === currentIndex ? 'block' : 'none';
  });
  currentIndex = (currentIndex + 1) % testimonials.length;
}, 4000);

// Inicializa a exibição
testimonials.forEach((t, i) => t.style.display = i === 0 ? 'block' : 'none');
