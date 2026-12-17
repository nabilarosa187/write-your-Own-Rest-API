export const validate = (schema) => (req, res, next) => {
  req.body = schema.parse(req.body); // a ZodError goes to the error handler -> 400
    next();
};