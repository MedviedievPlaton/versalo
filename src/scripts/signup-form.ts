import { trackLead, getDataLayer } from '../lib/analytics';
import { validateEmail, validateName } from '../lib/validation';
import type { Plan } from '../data/pricing';

type FieldName = 'name' | 'email';

const validators: Record<FieldName, (value: string) => string | undefined> = {
  name: validateName,
  email: validateEmail,
};

export function initSignupForm(form: HTMLFormElement, success: HTMLElement): void {
  getDataLayer();
  const plan = form.dataset.plan as Plan['id'];
  let submitted = false;

  const field = (name: FieldName) => form.elements.namedItem(name) as HTMLInputElement;

  const check = (name: FieldName): boolean => {
    const input = field(name);
    const error = validators[name](input.value);
    const box = document.getElementById(`${input.id}-error`);
    if (box) box.textContent = error ?? '';
    if (error) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return !error;
  };

  (Object.keys(validators) as FieldName[]).forEach((name) => {
    field(name).addEventListener('input', () => {
      if (field(name).getAttribute('aria-invalid') === 'true') check(name);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submitted) return;
    const results = (Object.keys(validators) as FieldName[]).map((name) => [name, check(name)] as const);
    const firstInvalid = results.find(([, ok]) => !ok);
    if (firstInvalid) {
      field(firstInvalid[0]).focus();
      return;
    }
    submitted = true;
    trackLead(plan);
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
}
