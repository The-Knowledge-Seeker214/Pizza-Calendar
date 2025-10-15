import { useState, useEffect } from "react";
import { ChromePicker } from "react-color";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ColorPickerProps {
  open: boolean;
  onClose: () => void;
  subject: string;
  currentColor: string;
  onColorChange: (color: string) => void;
}

export function ColorPicker({
  open,
  onClose,
  subject,
  currentColor,
  onColorChange,
}: ColorPickerProps) {
  const [tempColor, setTempColor] = useState(currentColor);

  useEffect(() => {
    setTempColor(currentColor);
  }, [currentColor, subject]);

  const handleSave = () => {
    onColorChange(tempColor);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-color-picker">
        <DialogHeader>
          <DialogTitle>Change Color</DialogTitle>
          <DialogDescription>
            Pick a color for <span className="font-semibold text-foreground">{subject}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-6 py-4">
          <ChromePicker
            color={tempColor}
            onChange={(color) => setTempColor(color.hex)}
            disableAlpha
          />

          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1"
              data-testid="button-save-color"
            >
              Apply Color
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
