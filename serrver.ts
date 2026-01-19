const enum State {
  Follower,
  Candidate,
  Leader,
}

const ELECTION_TIMEOUT: number = 150;

type Server = {
  InitialState: State.Follower;
  ElectionTimeout: number;
  TermNumber: 0;
  RequestVote: () => void;
  AppendEntries: () => void;
  Log: Map<string, string>;
};
