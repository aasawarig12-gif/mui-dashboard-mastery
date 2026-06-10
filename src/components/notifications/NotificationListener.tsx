import { useEffect } from "react";
import { socket } from "../../services/socket";

const NotificationListener = () => {
  useEffect(() => {
    socket.on("notification", (data) => {
      console.log("Notification:", data);
   
    socket.emit("message", {
  text: "Hello Server",
});
   
    });

    return () => {
      socket.off("notification");
    };
  }, []);

  return null;
};

export default NotificationListener;