export default (err, req, res, next) => {
    if (err && err.error && err.error.isJoi) {
        if (err.statusCode == 500) {
            if (process.env.ENV == "development") {
                return res.status(500).json({
                    status: 500,
                    message: err.error.details[0].message,
                });
            } else if (process.env.ENV == "production") {
                return res.status(500).json({
                    status: 500,
                    message: "Server error",
                });
            }
        }
        return res.status(422).json({
            status: 422,
            message: err.error.details[0].message,
        });
    }
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            status: err.statusCode,
            message: err.message,
        });
    } else {
        return res.status(500).json({
            status: 500,
            message: err.message,
        });
    }
};
