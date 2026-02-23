"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_route_1 = require("./users/user.route");
const error_middleware_1 = require("./error.middleware");
const db_1 = require("./db");
const main = (config) => __awaiter(void 0, void 0, void 0, function* () {
    //EXTRACATION
    const { PORT, DB_URI } = config;
    yield (0, db_1.connectDB)(DB_URI);
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.use("/users", user_route_1.userRouter);
    app.use(error_middleware_1.errorHandler);
    app.listen(PORT, () => {
        console.log("Server started  and listen  on port", PORT);
    });
});
const PORT = 3000;
const DB_URI = 'mongodb://127.0.0.1:27017/test_db';
const config = { PORT, DB_URI };
//boostrap
main(config);
