import { UncloudLogo } from '@/components/icons';
import { Progress } from '@/components/ui/progress';

interface LoadingScreenProps {
  progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="w-64 space-y-4">
        <UncloudLogo className="mx-auto h-8 w-auto text-foreground" />
        <Progress value={progress} className="w-full" />
        <p className="text-center text-sm text-muted-foreground">{Math.round(progress)}% Loaded</p>
      </div>
    </div>
  );
}
