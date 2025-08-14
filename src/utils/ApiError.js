const ApiError = (res, code, message = "Internal Server Error", errors = []) => {
  return res.status(code).json({
    success: false,
    message,
    data: null,
    errors,
  });
};

export { ApiError };
