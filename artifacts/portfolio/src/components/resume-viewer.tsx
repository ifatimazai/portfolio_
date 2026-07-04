import { Download, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const RESUME_PATH = `${import.meta.env.BASE_URL}resume.pdf`;

export function ResumeViewer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[92vw] h-[85vh] p-0 gap-0 bg-card border border-border/40 flex flex-col overflow-hidden">
        <DialogHeader className="flex-row items-center justify-between px-6 py-4 border-b border-border/40 space-y-0">
          <DialogTitle className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Resume — Fatima Yousaf
          </DialogTitle>
          <a
            href={RESUME_PATH}
            download="Fatima-Yousaf-Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-download-resume"
          >
            <Download size={16} />
            Download
          </a>
        </DialogHeader>
        <div className="flex-1 bg-background/40">
          <iframe
            src={RESUME_PATH}
            title="Fatima Yousaf Resume"
            className="w-full h-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { RESUME_PATH };
