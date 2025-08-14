const ApiResponse = (res, code, message, data = null, success = true) => {
  return res.status(code).json({
    success,
    message,
    data,
  });
};

export { ApiResponse };
