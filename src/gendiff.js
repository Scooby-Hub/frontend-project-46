#!/usr/bin/env node

import { parsFiles } from './utils.js';
import _ from 'lodash';

export const genDiff = (filepath1, filepath2) => {
  const file1 = parsFiles(filepath1);
  const file2 = parsFiles(filepath2);

  const fileJson1 = JSON.parse(file1);
  const fileJson2 = JSON.parse(file2);

  const fileJsonArr1 = Object.entries(fileJson1);
  const fileJsonArr2 = Object.entries(fileJson2);
  const commonFileJsonArr = [...fileJsonArr1, ...fileJsonArr2].sort().sort((a, b) => {
    if(a[0] === "timeout" && b[0] === "timeout") {
      if((a[1] - b[1])) return -1;
      // if(!(a[1] - b[1])) return 1;
    }
    return 0;
  });



  const commonFileJsonArrBuff = commonFileJsonArr.filter((item, index) => {
    for (let elem in commonFileJsonArr) {
      if (item[0] === commonFileJsonArr[elem][0] && item[1] === commonFileJsonArr[elem][1]) {
        if (index !== elem && index < elem) return false;
      }
    }
    return true;
  })

  const result1 = commonFileJsonArrBuff.reduce((acc, item, index) => {
    if(item[0] in fileJson1 && item[0] in fileJson2) {
      if(item[1] === fileJson1[item[0]] && item[1] === fileJson2[item[0]]) {
        return acc + "    " +item[0] + ": " + item[1] + "\n";
      }
      else if(item[1] !== fileJson1[item[0]]) {
        return acc + "  + " + item[0] + ": " + item[1] + "\n";
      }
      // else if(item[1] !== fileJson2[item[0]]) {
      return acc + "  - " + item[0] + ": " + item[1] + "\n";
      // }
    }
    
    if(item[0] in fileJson1 && !(item[0] in fileJson2)) {
      // if(item[1] === fileJson1[item[0]]) {
        return acc + "  - " + item[0] + ": " + item[1] + "\n";
      // }
    }

    // if(!(item[0] in fileJson1) && item[0] in fileJson2) {
      // if(item[1] === fileJson2[item[0]]) {
        return acc + "  + " + item[0] + ": " + item[1] + "\n";
      // }
    // }
    
  }, "{\n") + "}"
  return result1;
}