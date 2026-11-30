import { readFileSync } from 'node:fs';

// export default parsFiles = (...fullNamePathes) => {
//     return fullNamePathes.map((itemFullFileName, index) => {
//         try {
//             return readFileSync(itemFullFileName, 'utf-8');  
//         }
//         catch (error) {
//             throw Error(`Wrong full file name for ${index + 1}st file. (It's dir path maybe.)`);
//         }
//     });
// }
export const parsFiles = (filePath) => {
    try {
        return readFileSync(filePath, 'utf-8');  
    }
    catch (error) {
        console.log(error);
        return undefined;
        // throw Error('Wrong full file name. (It\'s dir path maybe.)');
    }
}
// // const aaa = parsFiles("C:\\Users\\AO\\Desktop\\Project Difference Calculator\\frontend-project-46\\file1.json");
// const aaa = parsFiles("C:\\Users\\AO\\Desktop\\Project Difference Calculator\\frontend-project-46");
// console.log(aaa)