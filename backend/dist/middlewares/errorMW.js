export const errorMW = (err, req, res, next) => {
    res.status(500).json({ message: err.message || "error" });
};
//# sourceMappingURL=errorMW.js.map