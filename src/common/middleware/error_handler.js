const errorHandler = (err, req, res, next) => {
    console.error("❌ ERROR:", err.message); // shows real error in terminal
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
    });
};

export default errorHandler;
