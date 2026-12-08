import { useCallback, useState } from "react";

// Guarda los valores de un formulario y valida cada campo al escribir
export default function useFormWithValidation(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  function handleChange(evt) {
    const { name, value, validationMessage, form } = evt.target;
    setValues((previousValues) => ({ ...previousValues, [name]: value }));
    setErrors((previousErrors) => ({ ...previousErrors, [name]: validationMessage }));
    setIsValid(form.checkValidity());
  }

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setIsValid(false);
  }, [initialValues]);

  return { values, errors, isValid, handleChange, resetForm };
}
