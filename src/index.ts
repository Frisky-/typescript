import { CsvFileReader } from './CvsFileReader';
import { MatchReader } from './MatchReader';
import { Summary } from './Summray';
import { WinAnalysis } from './analyzer/WinsAnalysis';
import { ConsoleReport } from './reports/ConsoleReport';
import { HtmlReport } from './reports/HtmlReport';

let matchReader = MatchReader.readFile('football.csv');
matchReader.load();
Summary.winsAnalysisWithHtmlReport('Man United').buildAndPrintReport(matchReader.matches);