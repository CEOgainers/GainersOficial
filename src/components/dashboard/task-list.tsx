"use client";

import { type Task } from "@/lib/types";
import { CheckCircle, FileText, Lock, Unlock } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Progress } from "../ui/progress";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { Skeleton } from "../ui/skeleton";

const initialTasks: Task[] = [
  { id: 1, title: "Create Your Account", description: "Complete your profile setup.", status: "completed", action: null },
  { id: 2, title: "Complete Payment", description: "Verify your payment to unlock course materials.", status: "unlocked", action: "payment" },
  { id: 3, title: "Submit Your Documents", description: "Upload necessary documents for verification.", status: "locked", action: "document" },
  { id: 4, title: "Introduction Quiz", description: "Take a short quiz to assess your initial knowledge.", status: "locked", action: null },
  { id: 5, title: "Module 1: Getting Started", description: "Begin your learning journey with the first module.", status: "locked", action: null },
  { id: 6, title: "Module 2: Core Concepts", description: "Dive deep into the core concepts of the subject.", status: "locked", action: null },
];

function DocumentFeedbackView() {
    return (
        <ScrollArea className="h-96">
        <div className="prose prose-sm p-4 font-body">
            <h2 className="font-headline">Your Submitted Essay</h2>
            <p>The historical significance of the Renaissance cannot be overstated. It was a fervent period of European cultural, artistic, political, and economic “rebirth” following the Middle Ages. <span className="bg-yellow-200/70 p-1 rounded-md shadow-sm">Comment: "Great opening! Clear and concise."</span> Generally described as taking place from the 14th century to the 17th century, the Renaissance promoted the rediscovery of classical philosophy, literature, and art. Some of the greatest thinkers, authors, statesmen, scientists, and artists in human history thrived during this era, while global exploration opened up new lands and cultures to European commerce. The Renaissance is credited with bridging the gap between the Middle Ages and modern-day civilization. <span className="bg-blue-200/70 p-1 rounded-md shadow-sm">Comment: "Could you expand on this transition? Add a specific example."</span></p>
            <p>The foundations of the Renaissance can be traced to Florence, Italy, in the 13th century. It was here that the love for classical antiquity was rekindled. <span className="bg-green-200/70 p-1 rounded-md shadow-sm">Comment: "Excellent point. Maybe mention the role of the Medici family here?"</span> The period saw a flourishing of the arts, with masterpieces from Leonardo da Vinci, Michelangelo, and Raphael. Their work was characterized by a new sense of realism and humanism.</p>
        </div>
        </ScrollArea>
    )
}

function TaskListSkeleton() {
    return (
        <Card className="shadow-lg rounded-xl">
            <CardHeader>
                <Skeleton className="h-7 w-48" />
                <div className="flex items-center gap-4 pt-2">
                    <Skeleton className="h-4 flex-grow" />
                    <Skeleton className="h-4 w-16" />
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-lg border">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-3 w-1/2" />
                        </div>
                        <Skeleton className="h-10 w-24" />
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const progress = useMemo(() => {
        const completedCount = tasks.filter(t => t.status === 'completed').length;
        return (completedCount / tasks.length) * 100;
    }, [tasks]);

    const handleCompleteTask = (taskId: number) => {
        setTasks(currentTasks => {
            const newTasks = [...currentTasks];
            const taskIndex = newTasks.findIndex(t => t.id === taskId);

            if (taskIndex !== -1 && newTasks[taskIndex].status === 'unlocked') {
                newTasks[taskIndex].status = 'completed';
                if (taskIndex + 1 < newTasks.length) {
                    newTasks[taskIndex + 1].status = 'unlocked';
                }
            }
            return newTasks;
        });
    };
    
    if (isLoading) {
        return <TaskListSkeleton />;
    }

    return (
        <Card className="shadow-lg rounded-xl overflow-hidden">
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Your Roadmap to Success</CardTitle>
                <div className="flex items-center gap-4 pt-2">
                    <Progress value={progress} className="flex-grow h-3" />
                    <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    {tasks.map((task, index) => (
                        <div key={task.id} className={`transition-all duration-500 ease-in-out ${task.status === 'locked' ? 'opacity-50' : 'opacity-100'}`}>
                            <div className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-secondary/50">
                                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                    task.status === 'completed' ? 'bg-green-500 text-white' :
                                    task.status === 'unlocked' ? 'bg-accent text-accent-foreground' : 'bg-muted'
                                }`}>
                                    {task.status === 'completed' ? <CheckCircle size={20} /> :
                                     task.status === 'unlocked' ? <Unlock size={20} /> : <Lock size={20} />}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">{task.title}</p>
                                    <p className="text-sm text-muted-foreground">{task.description}</p>
                                </div>
                                {task.action === 'document' && task.status !== 'locked' && (
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline"><FileText className="mr-2 h-4 w-4" />View Feedback</Button>
                                        </DialogTrigger>
                                        <DialogContent className="sm:max-w-2xl">
                                            <DialogHeader>
                                                <DialogTitle>Document Feedback</DialogTitle>
                                                <DialogDescription>Here are the comments on your submitted document.</DialogDescription>
                                            </DialogHeader>
                                            <DocumentFeedbackView />
                                        </DialogContent>
                                    </Dialog>
                                )}
                                <Button
                                    onClick={() => handleCompleteTask(task.id)}
                                    disabled={task.status !== 'unlocked'}
                                >
                                    {task.status === 'completed' ? 'Done' : 'Complete Task'}
                                </Button>
                            </div>
                            {index < tasks.length - 1 && <div className="h-4 w-px bg-border mx-auto" style={{marginLeft: '2rem'}} />}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
