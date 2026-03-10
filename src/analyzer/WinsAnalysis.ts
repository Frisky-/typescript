import { MatchData } from '../MatchData';
import { Result } from '../MatchResults';
import { Analyzer } from '../Summray';

export class WinAnalysis implements Analyzer {

    constructor(
        public teamName: string) { }

    run(matches: MatchData[]): string {
        let teamWins = 0;
        for (let match of matches) {
            if (match[1] === this.teamName && match[5] === Result.Home) {
                teamWins++;
            } else if (match[2] === this.teamName && match[5] === Result.Away) {
                teamWins++;
            }
        }
        return `Team ${this.teamName} won ${teamWins} matches!`
    }
}