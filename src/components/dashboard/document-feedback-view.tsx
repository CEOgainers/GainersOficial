"use client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { type FeedbackComment, type HighlightedContent } from "@/lib/types";

const mockComments: FeedbackComment[] = [
    { id: 'c1', text: "Great opening! Clear and concise.", author: "Instructor" },
    { id: 'c2', text: "Could you expand on this transition? Add a specific example.", author: "Instructor" },
    { id: 'c3', text: "Excellent point. Maybe mention the role of the Medici family here?", author: "Instructor" },
];

const mockContent: HighlightedContent[] = [
    { text: "The historical significance of the Renaissance cannot be overstated. It was a fervent period of European cultural, artistic, political, and economic “rebirth” following the Middle Ages. ", commentId: null },
    { text: "Generally described as taking place from the 14th century to the 17th century, the Renaissance promoted the rediscovery of classical philosophy, literature, and art.", commentId: 'c1' },
    { text: " Some of the greatest thinkers, authors, statesmen, scientists, and artists in human history thrived during this era, while global exploration opened up new lands and cultures to European commerce. ", commentId: null },
    { text: "The Renaissance is credited with bridging the gap between the Middle Ages and modern-day civilization.", commentId: 'c2' },
    { text: "\n\nThe foundations of the Renaissance can be traced to Florence, Italy, in the 13th century. ", commentId: null },
    { text: "It was here that the love for classical antiquity was rekindled.", commentId: 'c3' },
    { text: " The period saw a flourishing of the arts, with masterpieces from Leonardo da Vinci, Michelangelo, and Raphael. Their work was characterized by a new sense of realism and humanism.", commentId: null },
]

const Highlight = ({ text, commentId }: { text: string, commentId: string | null }) => {
    if (!commentId) {
        return <span>{text}</span>;
    }

    const comment = mockComments.find(c => c.id === commentId);

    return (
        <TooltipProvider delayDuration={100}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className="bg-yellow-200/70 p-1 rounded-md shadow-sm cursor-pointer">
                        {text}
                    </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-card text-card-foreground border-primary">
                    <p className="font-bold">{comment?.author}</p>
                    <p>{comment?.text}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}


export default function DocumentFeedbackView() {
    return (
        <ScrollArea className="h-96 w-full">
            <div className="prose prose-lg p-6 font-body whitespace-pre-wrap">
                <h2 className="font-headline text-primary">Your Submitted Essay</h2>
                <p>
                    {mockContent.map((content, index) => (
                        <Highlight key={index} text={content.text} commentId={content.commentId} />
                    ))}
                </p>
            </div>
        </ScrollArea>
    )
}
