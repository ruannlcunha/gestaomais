import { useState } from "react";

const ERROR_MESSAGE = "Campo obrigatório";

export function useForm(initialFormData = {}) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  function handleChange(fieldName, fieldValue) {
    setFormData((pastInfo) => ({
      ...pastInfo,
      [fieldName]: fieldValue,
    }));

    setErrors((pastErrors) => {
      if (!pastErrors[fieldName]) return pastErrors;
      const updatedErrors = { ...pastErrors };
      delete updatedErrors[fieldName];
      return updatedErrors;
    });
  }

  function validate(requiredFields = Object.keys(initialFormData)) {
    const newErrors = {};

    requiredFields.forEach((field) => {
      const value = formData[field];
      if (value === undefined || value === null || String(value).trim() === "") {
        newErrors[field] = ERROR_MESSAGE;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function resetForm() {
    setFormData(initialFormData);
    setErrors({});
  }

  return {
    formData,
    errors,
    handleChange,
    validate,
    resetForm,
    setFormData,
  };
}