import { actions } from 'astro:actions';

const form = document.getElementById('estimate-form');
const status = document.getElementById('form-status');
const submitButton = document.querySelector('#estimate-form button[type="submit"]');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (status.hasAttribute("data-error")) status.removeAttribute("data-error")
  status.textContent = 'Sending...';
  if (submitButton) submitButton.disabled = true;

  const data = {
    website_type: form.website_type.value,
    number_of_pages: form.number_of_pages.value,
    features: Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
      .map(input => input.closest('label')?.querySelector('.checkbox-text')?.textContent?.trim() || input.value),
    name: form.fullname.value,
    email: form.email.value,
    business_name: form.business_name.value,
    current_website: form.current_website.value,
    message: form.message.value,
    nickname: form.nickname.value,
  };

  try {
    const { data: result, error } = await actions.submitEstimate(data);

    if (!error && result?.success) {
      status.textContent = '✓ Message sent! I\'ll get back to you soon.';
      form.reset();
      handleBackButtonClick();
      window.umami?.track('estimate-form-submitted');
    } else {
      status.textContent = error?.message || 'Something went wrong. Please try again.';
      if (!status.hasAttribute("data-error")) status.setAttribute("data-error", "")
    }
  } catch (error) {
    console.error('Error:', error);
    status.textContent = 'Network error. Please try again.';
    if (!status.hasAttribute("data-error")) status.setAttribute("data-error", "")
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});


const checkStep1Complete = () => {
  const step1Fields = [
    form.website_type,
    form.number_of_pages,
  ];

  const allFilled = step1Fields.every(field => field.value.trim() !== '');

  return allFilled;
}

const handleNextButtonClick = () => {
  if (checkStep1Complete()) {
    document.querySelectorAll('[data-step="1"]').forEach(el => el.classList.add('form-item-hidden'));
    document.querySelectorAll('[data-step="2"]').forEach(el => el.classList.remove('form-item-hidden'));
    document.getElementById("form-step-1").classList.remove('show-errors');
  } else {
    // Show validation errors for step 1 fields
    document.getElementById("form-step-1").classList.add('show-errors');
  }
}

const handleBackButtonClick = () => {
  document.querySelectorAll('[data-step="2"]').forEach(el => el.classList.add('form-item-hidden'));
  document.querySelectorAll('[data-step="1"]').forEach(el => el.classList.remove('form-item-hidden'));
  document.getElementById("form-step-1").classList.remove('show-errors');
}

document.getElementById('estimate-form-next-button').addEventListener('click', handleNextButtonClick);
document.getElementById('estimate-form-back-button').addEventListener('click', handleBackButtonClick);