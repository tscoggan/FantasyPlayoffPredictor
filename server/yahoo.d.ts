declare module "yahoo-fantasy" {
  export default class YahooFantasy {
    constructor(
      appKey: string,
      appSecret: string,
      tokenCallback?: (error: any, token: any) => void,
      redirectUri?: string
    );

    auth(res: any): void;
    authCallback(req: any, callback: (error: any) => void): void;
    setUserToken(token: string): void;

    token: any;

    user: {
      games(callback: (err: any, data: any) => void): void;
      game_leagues(
        game: string,
        season: string,
        callback: (err: any, data: any) => void
      ): void;
    };

    league: {
      meta(leagueKey: string, callback: (err: any, data: any) => void): void;
      standings(leagueKey: string, callback: (err: any, data: any) => void): void;
    };

    team: {
      roster(teamKey: string, callback: (err: any, data: any) => void): void;
    };
  }
}
