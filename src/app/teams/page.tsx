import { PageHeader } from '@/components/PageHeader';
import { getTeams } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';

export default function TeamsPage() {
  const teams = getTeams();

  return (
    <div className="container mx-auto p-4 md:p-6">
      <PageHeader
        title="Teams"
        description="Meet the teams competing in the league."
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teams.map((team) => (
          <Link key={team.id} href={`/teams/${team.id}`} className="group">
            <Card className="h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <Image src={team.logoUrl} alt={team.name} width={80} height={80} className="rounded-full border" data-ai-hint="team logo" />
                <h3 className="text-xl font-semibold">{team.name}</h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
