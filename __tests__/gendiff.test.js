import { fileURLToPath } from 'url'
import { describe, expect, test } from "vitest";
import fs from 'fs'
import path from 'path'
import { genDiff } from '../src/gendiff.js';
import { parsFiles } from '../src/utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const toDiffJson = genDiff;
const jsonOne = `${__dirname}/../__fixtures__/gendiffJs/file1.json`;
const jsonTwo = `${__dirname}/../__fixtures__/gendiffJs/file2.json`;
const jsonThree = `${__dirname}/../__fixtures__/gendiffJs/file3.json`;
const jsonFour = `${__dirname}/../__fixtures__/gendiffJs/file4.json`;

describe("genDiff", () => {
    test("t1", () => {
        const pathFile = `${__dirname}/../__fixtures__/gendiffJs/file.txt`;
        const text = fs.readFileSync(pathFile, "utf-8");
        const exp = toDiffJson(jsonOne, jsonTwo);
        expect(exp.trim()).toBe(text.trim());
    });
    test("t2", () => {
        const pathFile = `${__dirname}/../__fixtures__/gendiffJs/file1.txt`;
        const text = fs.readFileSync(pathFile, "utf-8");
        const exp = toDiffJson(jsonThree, jsonFour);
        expect(exp.trim()).toBe(text.trim());
    });
});


const toParsFiles = parsFiles;
const jsonOneUtil = `${__dirname}/../__fixtures__/utilsJs/file.json`;

describe("utils", () => {
    test("t1", () => {
        const pathFileUtil = `${__dirname}/../__fixtures__/utilsJs/file.txt`;
        const textUtil = fs.readFileSync(pathFileUtil, "utf-8");
        const expUtil = toParsFiles(jsonOneUtil);
        expect(expUtil.trim()).toBe(textUtil.trim());
    });

    test("t2", () => {
        expect(() => toParsFiles(`${jsonOneUtil}1`)).toThrow('Wrong full file name');
    });  
});