"use client";

import { type Task } from "@/lib/types";
import { CheckCircle, FileText, Lock, Unlock } from "lucide-react";
import { useMemo, useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Progress } from "../ui/progress";
import { Skeleton } from "../ui/skeleton";
import DocumentFeedbackView from "./document-feedback-view";

const initialTasks: Task[] = [
  { id: 1, title: "Create Your Account", description: "Complete your profile setup.", status: "completed", action: null },
  { id: 2, title: "Complete Payment", description: "Verify your payment to unlock course materials.", status: "unlocked", action: "payment" },
  { id: 3, title: "Submit Your Documents", description: "Upload necessary documents for verification.", status: "locked", action: "document" },
  { id: 4, title: "Introduction Quiz", description: "Take a short quiz to assess your initial knowledge.", status: "locked", action: null },
  { id: 5, title: "Module 1: Getting Started", description: "Begin your learning journey with the first module.", status: "locked", action: null },
  { id: 6, title: "Module 2: Core Concepts", description: "Dive deep into the core concepts of the subject.", status: "locked", action: null },
];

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
                                        <DialogContent className="sm:max-w-3xl">
                                            <DialogHeader>
                                                <DialogTitle>Document Feedback</DialogTitle>
                                                <DialogDescription>Here are the comments on your submitted document. Hover over highlighted text to see comments.</DialogDescription>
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
