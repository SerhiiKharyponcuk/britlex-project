// ==== ЛОАДЕР ====
import './js/loader';
// ==== ПОВІДОМЛЕННЯ ====
import './js/contact-message';
// ==== БУРГЕР ====
import burgerMenu from './js/burger';
burgerMenu();

// ==== ПЛАВНИЙ СКРОЛ ДО СЕКЦІЙ ====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const id = link.getAttribute('href').substring(1);
    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      history.pushState(null, '', `#${id}`);
    }
  });

  document.querySelectorAll('[data-scroll-to]').forEach(button => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.scrollTo);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', `#${target.id}`);
      }
    });
  });

  const modal = document.querySelector('[data-modal]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalEyebrow = document.querySelector('[data-modal-eyebrow]');
  const modalText = document.querySelector('[data-modal-text]');
  const modalFeatures = document.querySelector('[data-modal-features]');
  const modalAction = document.querySelector('[data-modal-action]');

  const modalContent = {
    self: {
      eyebrow: 'Most affordable',
      title: 'Self-study online course',
      text: 'Learn at your own pace with structured lessons, practical exercises and helpful resources.',
      features: ['On-demand video lessons', 'Weekly practice tasks', 'Student progress dashboard']
    },
    live: {
      eyebrow: 'Popular choice',
      title: 'Live online classes',
      text: 'Join interactive group lessons with an expert teacher and learners from around the world.',
      features: ['Small group sessions', 'Real-time speaking practice', '7-day free trial']
    },
    tuition: {
      eyebrow: 'Personal coaching',
      title: 'Personal Tuition',
      text: 'Get a personalised learning plan and one-to-one feedback focused on your goals.',
      features: ['Private teacher sessions', 'Individual learning plan', 'Priority lesson scheduling']
    }
  };

  const skillsContent = {
    Speaking: ['Live pronunciation practice', 'Guided conversations', 'Confidence-building exercises'],
    Writing: ['Grammar and sentence structure', 'Creative writing prompts', 'Personal feedback'],
    Reading: ['Short texts and articles', 'Vocabulary in context', 'Comprehension activities'],
    Listening: ['Real-life audio clips', 'Clear listening strategies', 'Accent practice']
  };

  function openModal({ eyebrow = 'Britlex', title, text, features = [] }) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalEyebrow.textContent = eyebrow;
    modalText.textContent = text;
    modalFeatures.innerHTML = features.map(feature => `<li>${feature}</li>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal__close').focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-plan]').forEach(button => {
    button.addEventListener('click', () => openModal(modalContent[button.dataset.plan]));
  });

  document.querySelectorAll('[data-skill]').forEach(button => {
    button.addEventListener('click', () => openModal({
      eyebrow: 'Skill training',
      title: button.dataset.skill,
      text: `Develop your ${button.dataset.skill.toLowerCase()} skills with focused lessons and practical feedback.`,
      features: skillsContent[button.dataset.skill]
    }));
  });

  document.querySelectorAll('[data-modal-contact]').forEach(button => {
    button.addEventListener('click', () => openModal({
      eyebrow: 'Free consultation',
      title: 'Let’s talk',
      text: 'Tell us about your goals and we will help you choose the right learning plan.',
      features: ['Friendly level assessment', 'Course recommendations', 'Flexible lesson schedule']
    }));
  });

  document.querySelectorAll('[data-modal-close]').forEach(button => {
    button.addEventListener('click', closeModal);
  });

  modalAction?.addEventListener('click', () => {
    closeModal();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', '#contact');
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });
});
