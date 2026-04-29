const { validationResult } = require("express-validator");

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const validationErrors = errors.array();

        return res.status(400).json({
            message: validationErrors[0].msg,
            errors: validationErrors
        });
    }
    next();
};

module.exports = validate;
