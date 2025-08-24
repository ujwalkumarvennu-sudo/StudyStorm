import { Button } from "@/components/ui/button";
import { Plus, Download, Pin, Trash2, Clock } from "lucide-react";

export default function QuickNotes() {
  const createNewNote = () => {
    // TODO: Implement note creation functionality
    alert("Create new note functionality would be implemented here");
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Quick Notes</h1>
        <div className="flex gap-3">
          <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" onClick={createNewNote} data-testid="button-new-note">
            <Plus className="w-4 h-4 mr-2" />
            New Note
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-study-muted">Filter:</span>
          <Button size="sm" className="bg-study-yellow text-black font-semibold" data-testid="filter-all">All</Button>
          <Button size="sm" variant="outline" className="bg-study-gray text-white hover:bg-study-muted" data-testid="filter-pinned">Pinned</Button>
          <Button size="sm" className="bg-red-500 text-white hover:bg-red-600" data-testid="filter-red">Red</Button>
          <Button size="sm" className="bg-blue-500 text-white hover:bg-blue-600" data-testid="filter-blue">Blue</Button>
          <Button size="sm" className="bg-green-500 text-white hover:bg-green-600" data-testid="filter-green">Green</Button>
          <Button size="sm" className="bg-purple-500 text-white hover:bg-purple-600" data-testid="filter-purple">Purple</Button>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* Add New Note Card */}
        <div 
          className="bg-study-gray border-2 border-dashed border-study-muted rounded-lg p-6 h-48 flex items-center justify-center hover:border-study-yellow transition-all cursor-pointer"
          onClick={createNewNote}
          data-testid="card-add-note"
        >
          <div className="text-center">
            <Plus className="text-study-yellow text-3xl mb-2 mx-auto" />
            <p className="text-study-muted">Add Note</p>
          </div>
        </div>

        {/* Sample Note 1 */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 rounded-lg p-4 h-48 relative group hover:shadow-lg transition-all" data-testid="note-physics">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-yellow-600" title="Pin" data-testid="button-pin-physics">
              <Pin className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Delete" data-testid="button-delete-physics">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Physics Formulas</h3>
          <p className="text-gray-700 text-sm">F = ma, E = mc², v = u + at, s = ut + ½at²</p>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            2 hours ago
          </div>
        </div>

        {/* Sample Note 2 */}
        <div className="bg-blue-100 border-l-4 border-blue-500 rounded-lg p-4 h-48 relative group hover:shadow-lg transition-all" data-testid="note-schedule">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-blue-600" title="Pin" data-testid="button-pin-schedule">
              <Pin className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Delete" data-testid="button-delete-schedule">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <div className="absolute top-2 left-2">
            <Pin className="text-blue-500 h-3 w-3" />
          </div>
          <h3 className="font-semibold text-gray-800 mb-2 mt-4">Study Schedule</h3>
          <p className="text-gray-700 text-sm">Monday: Math (2hrs)<br/>Tuesday: Biology (1.5hrs)<br/>Wednesday: History (1hr)</p>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            1 day ago
          </div>
        </div>

        {/* Sample Note 3 */}
        <div className="bg-green-100 border-l-4 border-green-500 rounded-lg p-4 h-48 relative group hover:shadow-lg transition-all" data-testid="note-biology">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-green-600" title="Pin" data-testid="button-pin-biology">
              <Pin className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Delete" data-testid="button-delete-biology">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Biology Notes</h3>
          <p className="text-gray-700 text-sm">Mitochondria - powerhouse of cell<br/>Chloroplasts - photosynthesis<br/>Nucleus - control center</p>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            3 days ago
          </div>
        </div>

        {/* Sample Note 4 */}
        <div className="bg-purple-100 border-l-4 border-purple-500 rounded-lg p-4 h-48 relative group hover:shadow-lg transition-all" data-testid="note-exams">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-purple-600" title="Pin" data-testid="button-pin-exams">
              <Pin className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Delete" data-testid="button-delete-exams">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Exam Reminders</h3>
          <p className="text-gray-700 text-sm">Math exam: Friday 2pm<br/>Biology quiz: Next Monday<br/>History project due: Next Wednesday</p>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            1 week ago
          </div>
        </div>

        {/* Sample Note 5 */}
        <div className="bg-red-100 border-l-4 border-red-500 rounded-lg p-4 h-48 relative group hover:shadow-lg transition-all" data-testid="note-dates">
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Pin" data-testid="button-pin-dates">
              <Pin className="h-3 w-3" />
            </Button>
            <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:text-red-600" title="Delete" data-testid="button-delete-dates">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2">Important Dates</h3>
          <p className="text-gray-700 text-sm">Finals week: Dec 15-22<br/>Spring break: Mar 1-8<br/>Graduation: May 15</p>
          <div className="absolute bottom-2 left-4 text-xs text-gray-500 flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            2 weeks ago
          </div>
        </div>
      </div>
    </div>
  );
}
