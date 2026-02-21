import { Card } from "@/app/components/card";
import Link from "next/link";

export default function Notifications() {
    return (
        <Card>
            <div><h1>Notifications Page</h1></div>
            <div><Link href="/complex-dashboard/archived" style={{color:'blue'}}>Archived Notifications</Link></div>
        </Card>
    );
}