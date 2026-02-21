// Imagine you're browsing a photo gallery. 
// You click on a small thumbnail image, traditionally, the whole page changes. You leave the gallery and go to a detail page. Intercepting routes. Say, wait, don't leave. Instead of a full page navigation, they load the photo details in a pop up box. We call this a modal or a light box. The key is that the gallery page, your context stays right there behind the box, the route is intercepted. The content from the new route is shown, but within the current layouts boundaries, this is useful for quick view edits or photo details. It maintains the user's focus on the originating page. You don't get lost in a new route hierarchy, and when you close the modal, you're right back where you started. Instantly. That's the core concept, maintaining context visually we noted earlier. The convention is different. It uses parentheses and dots in the folder names. That's how next ojf knows to intercept. But the main idea is quick views without. 

import Link from "next/link";


export default function F1Page() {
    return (
        <div>
            <h1>F1 Page</h1>
            <div>
                <Link href="/f1/f2" style={{color:'blue'}}>Go to f2</Link>
            </div>
        </div>
    );
}