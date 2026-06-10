import { useState } from "react";
import { Button, Snackbar } from "@mui/material";

const NotificationSnackbar = () => {
  const [open, setOpen] = useState(false);

  const showNotification = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button
        variant="contained"
        onClick={showNotification}
      >
        Show Notification
      </Button>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        message="New employee added successfully!"
      />
    </>
  );
};

export default NotificationSnackbar;