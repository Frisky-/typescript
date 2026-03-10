import { Result } from './MatchResults'
import * as utils from './utils';
import { CsvFileReader } from './CvsFileReader';
interface DataReader {
    read(): void
    data: string[][]
}
import { MatchData } from './MatchData';

export class MatchReader {
    matches: MatchData[] = [];


    static readFile(fileName: string) {
        return new MatchReader(new CsvFileReader(fileName))
    }


    constructor(public reader: DataReader) {

    }


    load(): void {
        this.reader.read();
        this.matches = this.reader.data.map((row: string[]): MatchData => {
            return [
                utils.dateStringToDate(row[0]),
                row[1],
                row[2],
                parseInt(row[3]),
                parseInt(row[4]),
                row[5] as Result,
                row[6]
            ];
        })
    }
}