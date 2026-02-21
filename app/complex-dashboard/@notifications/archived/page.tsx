import { Card } from "@/app/components/card";
import Link from "next/link";

export default function ArchivedNotifications() {
    return (
        <Card>
            <div><h1>Archived Notifications Page</h1></div>
            <div><Link href="/complex-dashboard" style={{color:'blue'}}>Back to Dashboard</Link></div>
        </Card>
    );
}