module.exports = (err, req, res, next) => {
    console.error('Error:', err.stack);

    // Log error details
    console.error({
        message: err.message,
        stack: err.stack,
        timestamp: new Date().toISOString(),
        url: req.originalUrl,
        method: req.method
    });

    // Send appropriate response
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        // API request
        res.status(err.status || 500).json({
            success: false,
            message: err.message || 'Internal Server Error',
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
        });
    } else {
        // Web request
        req.flash('error', err.message || 'Something went wrong');
        res.status(err.status || 500).redirect('/');
    }
};
