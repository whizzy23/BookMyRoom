import AnimatedLoader from '@/components/AnimatedLoader';

export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <AnimatedLoader
        variant="ring"
        size="lg"
        text="Loading Room Details"
        showText={true}
      />
    </main>
  );
}
