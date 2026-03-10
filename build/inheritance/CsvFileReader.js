"use strict";
// import fs from 'fs';
// import *  as utils from './utils';
// import { Result } from './MatchResults';
// export abstract class CsvFileReader<T> {
//     data: T[] = [];
//     constructor(public fileName: string) {
//     }
//     abstract mapRow(row: string[]): T;
//     read() {
//         this.data = fs.readFileSync(this.fileName, { encoding: 'utf8' }).split('\n').map((row: string): string[] => {
//             return row.split(',')
//         }).map(this.mapRow);
//     }
// }
//# sourceMappingURL=CsvFileReader.js.map