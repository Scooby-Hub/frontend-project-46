import { readFileSync } from 'node:fs';

export const parsFiles = (filePath) => {
    try {
        return readFileSync(filePath, 'utf-8');  
    }
    catch (error) {
        throw new Error("Wrong full file name", { cause: error });
    }
}
