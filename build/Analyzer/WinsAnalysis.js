"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WinAnalysis = void 0;
const MatchResults_1 = require("../MatchResults");
class WinAnalysis {
    constructor(teamName) {
        this.teamName = teamName;
    }
    run(matches) {
        let teamWins = 0;
        for (let match of matches) {
            if (match[1] === this.teamName && match[5] === MatchResults_1.Result.Home) {
                teamWins++;
            }
            else if (match[2] === this.teamName && match[5] === MatchResults_1.Result.Away) {
                teamWins++;
            }
        }
        return `Team ${this.teamName} won ${teamWins} matches!`;
    }
}
exports.WinAnalysis = WinAnalysis;
//# sourceMappingURL=WinsAnalysis.js.map