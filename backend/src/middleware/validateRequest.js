const validateRequest = (schema) => (req, res, next) => {
  if (!schema) {
    return next();
  }

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (!error) {
    return next();
  }

  const errors = error.details.map((item) => ({
    field: item.path.join("."),
    message: item.message,
  }));

  return res.status(422).json({
    success: false,
    message: "Validation failed",
    errors,
  });
};

module.exports = validateRequest;
