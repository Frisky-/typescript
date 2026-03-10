import { OutputTarger } from '../Summray';
import fs from 'fs';

export class HtmlReport implements OutputTarger {

    constructor() {

    }

    print(report: string): void {
        const html = `
        <div>
            <h1>Analysis Output<h1>
            <div>${report}</div>
        </div>
        `;

        fs.writeFileSync('Analysis.html', html);

    }
}