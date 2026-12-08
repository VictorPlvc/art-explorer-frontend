import { useEffect } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
import useFormWithValidation from "../../hooks/useFormWithValidation";
import {
  MAX_NAME_LENGTH,
  MIN_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
} from "../../utils/constants";

const INITIAL_VALUES = { email: "", password: "", name: "" };

function RegisterModal({ isOpen, isLoading, serverError, onClose, onRegister, onSwitchToLogin }) {
  const { values, errors, isValid, handleChange, resetForm } = useFormWithValidation(INITIAL_VALUES);

  useEffect(() => {
    if (isOpen) resetForm();
  }, [isOpen, resetForm]);

  function handleSubmit(evt) {
    evt.preventDefault();
    onRegister(values);
  }

  return (
    <ModalWithForm
      isOpen={isOpen}
      title="Registrarse"
      name="register"
      submitText={isLoading ? "Registrando…" : "Registrarse"}
      isSubmitDisabled={!isValid || isLoading}
      serverError={serverError}
      onClose={onClose}
      onSubmit={handleSubmit}
      footer={(
        <>
          o{" "}
          <button className="modal-form__link" type="button" onClick={onSwitchToLogin}>
            Inicia sesión
          </button>
        </>
      )}
    >
      <label className="modal-form__label" htmlFor="register-email">Correo electrónico</label>
      <input
        className={`modal-form__input${errors.email ? " modal-form__input_type_error" : ""}`}
        id="register-email"
        type="email"
        name="email"
        placeholder="Introduce tu correo"
        value={values.email}
        onChange={handleChange}
        required
      />
      <span className="modal-form__error">{errors.email}</span>

      <label className="modal-form__label" htmlFor="register-password">Contraseña</label>
      <input
        className={`modal-form__input${errors.password ? " modal-form__input_type_error" : ""}`}
        id="register-password"
        type="password"
        name="password"
        placeholder={`Mínimo ${MIN_PASSWORD_LENGTH} caracteres`}
        minLength={MIN_PASSWORD_LENGTH}
        value={values.password}
        onChange={handleChange}
        required
      />
      <span className="modal-form__error">{errors.password}</span>

      <label className="modal-form__label" htmlFor="register-name">Nombre de usuario</label>
      <input
        className={`modal-form__input${errors.name ? " modal-form__input_type_error" : ""}`}
        id="register-name"
        type="text"
        name="name"
        placeholder="Introduce tu nombre"
        minLength={MIN_NAME_LENGTH}
        maxLength={MAX_NAME_LENGTH}
        value={values.name}
        onChange={handleChange}
        required
      />
      <span className="modal-form__error">{errors.name}</span>
    </ModalWithForm>
  );
}

export default RegisterModal;
