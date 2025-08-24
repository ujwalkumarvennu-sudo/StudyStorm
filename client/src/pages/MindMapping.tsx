import { Button } from "@/components/ui/button";
import { Plus, Link as LinkIcon, ZoomIn, ZoomOut, Download, GitBranch } from "lucide-react";

export default function MindMapping() {
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Mind Maps</h1>
        <Button className="bg-study-yellow text-black hover:bg-yellow-400 font-semibold" data-testid="button-new-map">
          <Plus className="w-4 h-4 mr-2" />
          New Map
        </Button>
      </div>

      {/* Toolbar */}
      <div className="bg-study-gray rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <Button className="bg-study-yellow text-black hover:bg-yellow-400" data-testid="button-add-node">
            <Plus className="w-4 h-4 mr-2" />
            Add Node
          </Button>
          <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-connect">
            <LinkIcon className="w-4 h-4 mr-2" />
            Connect
          </Button>
          <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-zoom-in">
            <ZoomIn className="w-4 h-4 mr-2" />
            Zoom In
          </Button>
          <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-zoom-out">
            <ZoomOut className="w-4 h-4 mr-2" />
            Zoom Out
          </Button>
          <Button variant="outline" className="border-study-muted text-white hover:bg-study-muted" data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-3">
          <div className="bg-study-gray rounded-lg h-96 lg:h-[600px] relative border-2 border-dashed border-study-muted flex items-center justify-center" data-testid="canvas-mindmap">
            <div className="text-center">
              <GitBranch className="text-study-yellow text-6xl mb-4 mx-auto" />
              <p className="text-xl text-study-muted" data-testid="text-canvas-instruction">
                Click "Add Node" to start creating your mind map
              </p>
              <p className="text-study-muted mt-2" data-testid="text-canvas-hint">
                Drag nodes to connect ideas and concepts
              </p>
            </div>

            {/* Sample Nodes for Demo */}
            <div className="absolute top-20 left-20 bg-study-yellow text-black px-4 py-2 rounded-lg font-semibold cursor-move" data-testid="node-main">
              Main Topic
            </div>
            <div className="absolute top-32 left-64 bg-blue-500 text-white px-4 py-2 rounded-lg cursor-move" data-testid="node-sub1">
              Subtopic 1
            </div>
            <div className="absolute bottom-32 left-32 bg-green-500 text-white px-4 py-2 rounded-lg cursor-move" data-testid="node-sub2">
              Subtopic 2
            </div>
          </div>
        </div>

        {/* Saved Maps List */}
        <div className="lg:col-span-1">
          <h3 className="text-xl font-semibold mb-4" data-testid="text-saved-maps-title">Saved Maps</h3>
          <div className="space-y-3">
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="map-biology">
              <h4 className="font-semibold text-study-yellow">Biology Chapter 5</h4>
              <p className="text-sm text-study-muted">Cell Structure</p>
              <p className="text-xs text-study-muted mt-2">Modified 2 days ago</p>
            </div>
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="map-history">
              <h4 className="font-semibold text-study-yellow">History Timeline</h4>
              <p className="text-sm text-study-muted">World War II</p>
              <p className="text-xs text-study-muted mt-2">Modified 1 week ago</p>
            </div>
            <div className="bg-study-gray p-4 rounded-lg hover:bg-opacity-80 transition-all cursor-pointer" data-testid="map-math">
              <h4 className="font-semibold text-study-yellow">Math Concepts</h4>
              <p className="text-sm text-study-muted">Calculus Basics</p>
              <p className="text-xs text-study-muted mt-2">Modified 2 weeks ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
