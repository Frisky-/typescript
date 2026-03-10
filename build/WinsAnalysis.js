"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WinAnalysis = void 0;
const MatchResults_1 = require("./MatchResults");
class WinAnalysis {
    constructor(teamName, matches, teamWins = 0) {
        this.teamName = teamName;
        this.matches = matches;
        this.teamWins = teamWins;
    }
    run() {
        for (let match of this.matches) {
            if (match[1] === this.teamName && match[5] === MatchResults_1.Result.Home) {
                this.teamWins++;
            }
            else if (match[2] === this.teamName && match[5] === MatchResults_1.Result.Away) {
                this.teamWins++;
            }
        }
    }
}
exports.WinAnalysis = WinAnalysis;
//# sourceMappingURL=WinsAnalysis.js.map