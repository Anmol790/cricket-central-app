import LiveScoringClientPage from './LiveScoringClientPage';

export default async function LiveScoringPage({ params }: { params: { matchId: string } }) {
  // We await the params in the Server Component
  const { matchId } = params;

  return <LiveScoringClientPage matchId={matchId} />;
}
