export const errorHandler = (error, req, res, next) => {
  let status = error.status || 500;
  let message = error.message || "Internal Server Error";

  console.error(`Error ${status}: ${message}`);

  if (process.env.NODE_ENV === "development") {
    console.error("Stack: ", error.stack);
  }

  res.status(status).json({
    error: true,
    status: status,
    message: message,
    ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
  });
};
