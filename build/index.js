"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const MatchReader_1 = require("./MatchReader");
const Summray_1 = require("./Summray");
let matchReader = MatchReader_1.MatchReader.readFile('football.csv');
matchReader.load();
Summray_1.Summary.winsAnalysisWithHtmlReport('Man United').buildAndPrintReport(matchReader.matches);
//# sourceMappingURL=index.js.map