#!/usr/bin/env node
import { program } from 'commander';
import genDiff from '../src/index.js';

let result;
program
  .version('1.0')
  // .command()
  .description('Programm to compare files')
  .argument('<filepath1>', 'first file')

  .argument('<filepath2>', 'second file')
  .option('-f, --format [type]', 'output format')
  .action((filepath1, filepath2) => {
    result = genDiff(filepath1, filepath2);
      console.log(result);
  })
  .parse();
