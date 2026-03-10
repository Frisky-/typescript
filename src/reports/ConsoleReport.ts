import { OutputTarger } from '../Summray';

export class ConsoleReport implements OutputTarger {
    constructor() {

    }

    print(report: string): void {
        console.log(report)
    }
}