import { MatchData } from './MatchData';
import { WinAnalysis } from './analyzer/WinsAnalysis';
import { HtmlReport } from './reports/HtmlReport';

export interface Analyzer {
    run(matches: MatchData[]): string;
}

export interface OutputTarger {
    print(report: string): void
}

export class Summary {

    static winsAnalysisWithHtmlReport(teamName: string) {
        return new Summary(
            new WinAnalysis(teamName),
            new HtmlReport()
        )
    }

    constructor(public analyzer: Analyzer, public outputTarget: OutputTarger) {
    }

    buildAndPrintReport(matches: MatchData[]): void {
        let output = this.analyzer.run(matches);
        this.outputTarget.print(output);
    }
}