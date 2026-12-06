import '../css/app.css';
import { createInertiaApp } from '@inertiajs/react';
import { TooltipProvider } from '@/components/ui/tooltip';

void createInertiaApp({
    serverHead: true,
    withApp: (app) => <TooltipProvider>{app}</TooltipProvider>,
    progress: {
        color: '#FFB901',
    },
});
