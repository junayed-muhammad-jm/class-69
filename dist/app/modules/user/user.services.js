"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServices = void 0;
const use_model_js_1 = require("./use.model.js");
const createUser = async (req, res) => {
    // const user = await User.find({ email: req.body.email });
    // if (user.length > 0) {
    //   res.status(httpStatus.UNAUTHORIZED).json({
    //     status: "error",
    //     message: " user already exist",
    //   });
    // }
    const createUser = await use_model_js_1.User.insertOne({
        ...req.body,
        // password: await encryptPassword(req.body.password),
    });
    return createUser;
};
exports.UserServices = {
    createUser,
};
//# sourceMappingURL=user.services.js.map