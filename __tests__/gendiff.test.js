import { fileURLToPath } from 'url'
import { describe, expect, test } from "vitest";
import fs from 'fs'
import path from 'path'
import { genDiff } from '../src/gendiff.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const toDiffJson = genDiff;
const jsonOne = `${__dirname}/../__fixtures__/file1.json`;
const jsonTwo = `${__dirname}/../__fixtures__/file2.json`;

describe("d1", () => {
    test("t1", () => {
        const pathFile = `${__dirname}/../__fixtures__/file.txt`;
        const text = fs.readFileSync(pathFile, "utf-8");
        const exp = toDiffJson(jsonOne, jsonTwo);
        expect(exp.trim()).toBe(text.trim());
    });
});
