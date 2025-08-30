import AnimatedLoader from '@/components/AnimatedLoader';

export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <AnimatedLoader
        variant="dots"
        size="lg"
        text="Preparing Room Form"
        showText={true}
      />
    </main>
  );
}
