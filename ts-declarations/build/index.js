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
// Импорт функции получения постов
const Posts_1 = require("./Posts");
// Импорт функции приветствия из legacy-модуля
const LegacyModule_1 = require("./LegacyModule");
// Импорт lodash для обработки данных
const lodash_1 = __importDefault(require("lodash"));
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        // Вывод приветствия
        console.log((0, LegacyModule_1.greet)('TypeScript'));
        // Получение постов через API
        const posts = yield (0, Posts_1.getPosts)();
        console.log('Posts:', posts);
        // _.capitalize — первая буква заглавная, остальные строчные
        const firstPostTitle = lodash_1.default.capitalize(posts[0].title);
        console.log('First post title:', firstPostTitle);
    });
}
main();
