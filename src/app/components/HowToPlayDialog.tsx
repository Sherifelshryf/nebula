import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';
import { QrCode } from 'lucide-react';

interface HowToPlayDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HowToPlayDialog({ open, onOpenChange }: HowToPlayDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border-purple-400/30 text-white p-0 overflow-hidden">
        {/* Header - Fixed at top */}
        <div className="px-6 pt-6 pb-4 border-b border-white/10">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-center mb-2">
              🎮 How to Play: Connect the Planet Cards
            </DialogTitle>
            <DialogDescription className="text-gray-300 text-center text-lg">
              Physical Card Game Instructions
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Scrollable Content */}
        <ScrollArea className="h-[calc(90vh-180px)] px-6">
          <div className="space-y-6 py-4">
          {/* Game Objective */}
          <div className="bg-white/10 rounded-lg p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold">Game Objective</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Be the first player to collect <strong className="text-yellow-300">4 planets</strong> by watching videos, 
              learning about space milestones, and correctly answering questions!
            </p>
          </div>

          {/* How to Play Steps */}
          <div className="bg-white/10 rounded-lg p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="text-xl">📋</span>
              </div>
              <h3 className="text-xl font-bold">How to Play</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Scan the QR Code</h4>
                  <p className="text-gray-300 text-sm">Scan the QR Code on the back of the Board. This will take you to a special page with NASA videos and resources.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Pick a Card</h4>
                  <p className="text-gray-300 text-sm">Choose any Planet card from the deck. Each card represents a major space milestone from 1958-2022.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Watch & Learn</h4>
                  <p className="text-gray-300 text-sm">Watch the official NASA videos and explore the educational resources about that historic space event.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center font-bold text-black">4</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Answer the Question</h4>
                  <p className="text-gray-300 text-sm">After learning about the event, answer the multiple-choice question correctly to collect that card!</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-bold">5</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Connect 4 Cards to Win!</h4>
                  <p className="text-gray-300 text-sm">Keep playing until you've connected 4 planets. The first player to connect 4 planets wins the game!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-lg p-5 border border-purple-400/30">
            <div className="flex items-center gap-3 mb-3">
              <QrCode className="w-6 h-6 text-purple-300" />
              <h3 className="text-xl font-bold">Key Features</h3>
            </div>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Each card has authentic NASA videos and educational content</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Learn about real space history from 1958 to 2022</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Perfect for classrooms, events, and space enthusiasts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">✓</span>
                <span>Play individually or compete with friends!</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-2 pb-4">
            <p className="text-blue-300 font-medium">
              🚀 Ready to explore NASA history? Start scanning QR codes and collecting cards!
            </p>
          </div>
        </div>
        </ScrollArea>

        {/* Footer - Fixed at bottom */}
        <div className="px-6 py-4 border-t border-white/10 bg-slate-900/50">
          <Button
            onClick={() => onOpenChange(false)}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
          >
            Got It! Let's Play 🚀
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}