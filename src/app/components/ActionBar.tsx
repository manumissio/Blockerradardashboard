import { Blocker } from '../types/blocker';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertTriangle, UserPlus, Calendar, FileText, ClipboardCopy } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface ActionBarProps {
  selectedBlocker: Blocker | null;
  onEscalate: (blockerId: string, escalatedTo: string, reason: string) => void;
  onAssignOwner: (blockerId: string, owner: string) => void;
  onSetDueDate: (blockerId: string, dueDate: string) => void;
  onAddNote: (blockerId: string, note: string) => void;
}

export function ActionBar({ 
  selectedBlocker, 
  onEscalate, 
  onAssignOwner, 
  onSetDueDate, 
  onAddNote 
}: ActionBarProps) {
  const [escalateOpen, setEscalateOpen] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [dueDateOpen, setDueDateOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const [escalatedTo, setEscalatedTo] = useState('');
  const [escalationReason, setEscalationReason] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [note, setNote] = useState('');

  const handleEscalate = () => {
    if (selectedBlocker && escalatedTo && escalationReason) {
      onEscalate(selectedBlocker.id, escalatedTo, escalationReason);
      setEscalateOpen(false);
      setEscalatedTo('');
      setEscalationReason('');
      toast.success(`Blocker ${selectedBlocker.id} escalated to ${escalatedTo}`);
    }
  };

  const handleAssignOwner = () => {
    if (selectedBlocker && newOwner) {
      onAssignOwner(selectedBlocker.id, newOwner);
      setOwnerOpen(false);
      setNewOwner('');
      toast.success(`Owner updated for ${selectedBlocker.id}`);
    }
  };

  const handleSetDueDate = () => {
    if (selectedBlocker && dueDate) {
      onSetDueDate(selectedBlocker.id, dueDate);
      setDueDateOpen(false);
      setDueDate('');
      toast.success(`Due date set for ${selectedBlocker.id}`);
    }
  };

  const handleAddNote = () => {
    if (selectedBlocker && note) {
      onAddNote(selectedBlocker.id, note);
      setNoteOpen(false);
      setNote('');
      toast.success(`Note added to ${selectedBlocker.id}`);
    }
  };

  const generateReportSnippet = () => {
    if (!selectedBlocker) return '';

    const snippet = `**${selectedBlocker.id}: ${selectedBlocker.title}**
Type: ${selectedBlocker.type} | Status: ${selectedBlocker.status} | Age: ${selectedBlocker.age} days
Risk Score: ${selectedBlocker.impact * selectedBlocker.urgency}/100 (Impact: ${selectedBlocker.impact}/10, Urgency: ${selectedBlocker.urgency}/10)

Owner: ${selectedBlocker.owner}
Impacted Milestones: ${selectedBlocker.impactedMilestones.join(', ')}

Next Action: ${selectedBlocker.nextAction}
${selectedBlocker.dueDate ? `Due: ${new Date(selectedBlocker.dueDate).toLocaleDateString()}` : ''}

${selectedBlocker.description}

${selectedBlocker.escalationHistory.length > 0 ? `Escalation History:
${selectedBlocker.escalationHistory.map(e => `- ${new Date(e.date).toLocaleDateString()}: Escalated to ${e.escalatedTo} (${e.reason})`).join('\n')}` : ''}

${selectedBlocker.pmNotes ? `PM Notes: ${selectedBlocker.pmNotes}` : ''}`;

    return snippet;
  };

  const copyToClipboard = () => {
    const snippet = generateReportSnippet();
    navigator.clipboard.writeText(snippet);
    toast.success('Report snippet copied to clipboard');
  };

  return (
    <>
      <div className="bg-white border-t px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-neutral-600">
            {selectedBlocker ? `Selected: ${selectedBlocker.id}` : 'No blocker selected'}
          </span>
          
          <div className="flex-1" />

          <Button
            variant="outline"
            size="sm"
            disabled={!selectedBlocker}
            onClick={() => setEscalateOpen(true)}
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Escalate
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={!selectedBlocker}
            onClick={() => setOwnerOpen(true)}
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Assign Owner
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={!selectedBlocker}
            onClick={() => setDueDateOpen(true)}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Set Due Date
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={!selectedBlocker}
            onClick={() => setNoteOpen(true)}
          >
            <FileText className="h-4 w-4 mr-2" />
            Add PM Note
          </Button>

          <Button
            variant="default"
            size="sm"
            disabled={!selectedBlocker}
            onClick={() => setReportOpen(true)}
          >
            <ClipboardCopy className="h-4 w-4 mr-2" />
            Create Report Snippet
          </Button>
        </div>
      </div>

      {/* Escalate Dialog */}
      <Dialog open={escalateOpen} onOpenChange={setEscalateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Escalate Blocker</DialogTitle>
            <DialogDescription>
              Escalate {selectedBlocker?.id} to a higher authority
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="escalate-to">Escalate To</Label>
              <Select value={escalatedTo} onValueChange={setEscalatedTo}>
                <SelectTrigger id="escalate-to">
                  <SelectValue placeholder="Select recipient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Program CTO">Program CTO</SelectItem>
                  <SelectItem value="Deputy CTO">Deputy CTO</SelectItem>
                  <SelectItem value="Program Manager">Program Manager</SelectItem>
                  <SelectItem value="Technical Director">Technical Director</SelectItem>
                  <SelectItem value="Government Sponsor">Government Sponsor</SelectItem>
                  <SelectItem value="Vendor Executive">Vendor Executive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="escalation-reason">Reason for Escalation</Label>
              <Textarea
                id="escalation-reason"
                value={escalationReason}
                onChange={(e) => setEscalationReason(e.target.value)}
                placeholder="Describe why this requires escalation..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEscalateOpen(false)}>Cancel</Button>
            <Button onClick={handleEscalate}>Escalate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Owner Dialog */}
      <Dialog open={ownerOpen} onOpenChange={setOwnerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Owner</DialogTitle>
            <DialogDescription>
              Update the owner for {selectedBlocker?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="new-owner">New Owner</Label>
              <Input
                id="new-owner"
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                placeholder="Enter name and role (e.g., J. Smith (Tech Lead))"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOwnerOpen(false)}>Cancel</Button>
            <Button onClick={handleAssignOwner}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Set Due Date Dialog */}
      <Dialog open={dueDateOpen} onOpenChange={setDueDateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Set Due Date</DialogTitle>
            <DialogDescription>
              Set a due date for {selectedBlocker?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDueDateOpen(false)}>Cancel</Button>
            <Button onClick={handleSetDueDate}>Set Date</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add PM Note Dialog */}
      <Dialog open={noteOpen} onOpenChange={setNoteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add PM Note</DialogTitle>
            <DialogDescription>
              Add a note to {selectedBlocker?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="pm-note">Note</Label>
              <Textarea
                id="pm-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Enter your PM note..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNoteOpen(false)}>Cancel</Button>
            <Button onClick={handleAddNote}>Add Note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Snippet Dialog */}
      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Report Snippet</DialogTitle>
            <DialogDescription>
              PM-friendly status update for {selectedBlocker?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-neutral-50 border rounded p-4 font-mono text-xs whitespace-pre-wrap max-h-96 overflow-y-auto">
              {generateReportSnippet()}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReportOpen(false)}>Close</Button>
            <Button onClick={copyToClipboard}>
              <ClipboardCopy className="h-4 w-4 mr-2" />
              Copy to Clipboard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
