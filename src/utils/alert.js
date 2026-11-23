import { toast } from "sonner";

export function notify(type, message) {
    switch (type) {
        case "success":
            toast.success(message);
            break;
        case "error":
            toast.error(message);
            break;
    }
}