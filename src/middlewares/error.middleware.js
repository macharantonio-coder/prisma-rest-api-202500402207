export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
};

export const errorHandler = (err, req, res, next) => {
  // Handle Prisma unique constraint violation
  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: `Duplicate value for unique field: ${err.meta?.target?.join(', ') || 'field'}`,
    });
  }

  // Handle Prisma foreign key or record-not-found errors
  if (err.code === 'P2003') {
    return res.status(400).json({
      success: false,
      message: 'Invalid relation reference (foreign key failed)',
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Record not found',
    });
  }

  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    message: err.message || 'Internal Server Error',
  };
  if (err.errors) response.errors = err.errors;

  return res.status(statusCode).json(response);
};