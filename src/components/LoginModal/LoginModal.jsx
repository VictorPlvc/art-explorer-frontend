import { useEffect } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import useFormWithValidation from "../../hooks/useFormWithValidation";

const INITIAL_VALUES = { email: "", password: "" };

function LoginModal({ isOpen, isLoading, serverError, onClose, onLogin, onSwitchToRegister }) {
  const { values, errors, isValid, handleChange, resetForm } = useFormWithValidation(INITIAL_VALUES);

  // Limpia el formulario cada vez que se abre la ventana
  useEffect(() => {
    if (isOpen) resetForm();
  }, [isOpen, resetForm]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onLogin(values);
  }

  return (
    <ModalWithForm
      isOpen={isOpen}
      title="Iniciar sesión"
      name="login"
      submitText={isLoading ? "Entrando…" : "Iniciar sesión"}
      isSubmitDisabled={!isValid || isLoading}
      serverError={serverError}
      onClose={onClose}
      onSubmit={handleSubmit}
      footer={(
        <>
          o{" "}
          <button className="modal-form__link" type="button" onClick={onSwitchToRegister}>
            Regístrate
          </button>
        </>
      )}
    >
      <label className="modal-form__label" htmlFor="login-email">Correo electrónico</label>
      <input
        className={`modal-form__input${errors.email ? " modal-form__input_type_error" : ""}`}
        id="login-email"
        type="email"
        name="email"
        placeholder="Introduce tu correo"
        value={values.email}
        onChange={handleChange}
        required
      />
      <span className="modal-form__error">{errors.email}</span>

      <label className="modal-form__label" htmlFor="login-password">Contraseña</label>
      <input
        className={`modal-form__input${errors.password ? " modal-form__input_type_error" : ""}`}
        id="login-password"
        type="password"
        name="password"
        placeholder="Introduce tu contraseña"
        value={values.password}
        onChange={handleChange}
        required
      />
      <span className="modal-form__error">{errors.password}</span>
    </ModalWithForm>
  );
}

export default LoginModal;
