import { Button } from './ui/button';

export function TestComponent() {
  const handleClick = () => {
    console.log('Test button clicked!');
    alert('Button works!');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <Button 
        onClick={handleClick}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4"
      >
        Test Button
      </Button>
    </div>
  );
}