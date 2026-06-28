import React, { useState } from 'react';
import { Camera } from '../types';
import { Plus, Trash2, RotateCcw, Save, X, Edit3, CheckCircle } from 'lucide-react';
import { INITIAL_CAMERAS } from '../data';

interface HoardingSettingsProps {
  cameras: Camera[];
  setCameras: React.Dispatch<React.SetStateAction<Camera[]>>;
}

export default function HoardingSettings({
  cameras,
  setCameras,
}: HoardingSettingsProps) {
  // Local state for editing camera inline
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editStream, setEditStream] = useState('');

  // Local state for adding a new camera
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newStream, setNewStream] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Start edit inline
  const startEdit = (cam: Camera) => {
    setEditingId(cam.id);
    setEditName(cam.name);
    setEditLocation(cam.location);
    setEditStream(cam.streamUrl);
  };

  // Save edit inline
  const saveEdit = (id: string) => {
    if (!editName.trim() || !editLocation.trim() || !editStream.trim()) {
      alert('Please fill out all fields.');
      return;
    }
    setCameras(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          name: editName,
          location: editLocation,
          streamUrl: editStream,
        };
      }
      return c;
    }));
    setEditingId(null);
    triggerNotification('Hoarding details saved successfully.');
  };

  // Delete camera
  const deleteCamera = (id: string) => {
    if (confirm('Are you sure you want to remove this camera feed?')) {
      setCameras(prev => prev.filter(c => c.id !== id));
      triggerNotification('Camera hoarding removed.');
    }
  };

  // Add camera
  const handleAddCamera = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newLocation.trim()) {
      alert('Please fill out Name and Location');
      return;
    }

    const id = newName.toLowerCase().replace(/\s+/g, '-');
    const newCam: Camera = {
      id,
      name: newName,
      location: newLocation,
      status: 'online',
      streamUrl: newStream.trim() || `rtsp://stream.fadenmedia.com/${id}`,
      baselineHourly: [
        0.05, 0.03, 0.02, 0.01, 0.03, 0.08, 0.25, 0.60, 0.70, 0.68,
        0.65, 0.50, 0.45, 0.48, 0.50, 0.58, 0.80, 0.88, 0.90, 0.85,
        0.78, 0.70, 0.50, 0.25
      ] // standard baseline pattern
    };

    setCameras(prev => [...prev, newCam]);
    setIsAdding(false);
    setNewName('');
    setNewLocation('');
    setNewStream('');
    triggerNotification('New camera hoarding registered successfully!');
  };

  // Reset to default
  const resetToDefault = () => {
    if (confirm('Reset all camera hoardings back to the original default lists? Any custom modifications or added cams will be deleted.')) {
      setCameras(INITIAL_CAMERAS);
      triggerNotification('Reverted back to baseline camera configurations.');
    }
  };

  return (
    <div className="space-y-6 select-none">
      {/* Tab Title header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Hoarding Settings & Management
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure baseline camera feeds, stream URLs, locations, or register new analytics modules.
          </p>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button
            id="btn-reset-cameras"
            onClick={resetToDefault}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
          
          <button
            id="btn-add-camera-form"
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center space-x-1.5 px-3 py-2 bg-[#E52E2E] hover:bg-[#C92222] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Camera</span>
          </button>
        </div>
      </div>

      {/* Success Notification Alert banner */}
      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg text-xs font-bold flex items-center space-x-2 animate-fade-in">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Add Camera Form Card */}
      {isAdding && (
        <form onSubmit={handleAddCamera} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4 max-w-xl animate-slide-down">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
              Register New Camera Hoarding
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Camera Name *
              </label>
              <input
                id="input-new-cam-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Olaya Road Underpass"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                Location *
              </label>
              <input
                id="input-new-cam-location"
                type="text"
                required
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="e.g. Olaya Street, Riyadh"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              Stream RTSP URL (Optional)
            </label>
            <input
              id="input-new-cam-stream"
              type="text"
              value={newStream}
              onChange={(e) => setNewStream(e.target.value)}
              placeholder="e.g. rtsp://stream.fadenmedia.com/olaya_underpass"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#E52E2E]/50 focus:border-[#E52E2E]"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              id="btn-submit-new-camera"
              type="submit"
              className="px-3 py-1.5 bg-[#E52E2E] hover:bg-[#C92222] text-white text-xs font-semibold rounded-lg"
            >
              Add Hoarding
            </button>
          </div>
        </form>
      )}

      {/* Settings Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest select-none">
                <th className="py-3 px-4">Camera Name</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">RTSP URL / Protocol</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {cameras.map((cam) => {
                const isEditing = editingId === cam.id;

                return (
                  <tr key={cam.id} className="hover:bg-slate-50/30 transition-colors">
                    {/* Name */}
                    <td className="py-3 px-4 font-bold text-slate-800">
                      {isEditing ? (
                        <input
                          id={`input-edit-name-${cam.id}`}
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded px-2 py-1 w-full text-xs"
                        />
                      ) : (
                        cam.name
                      )}
                    </td>

                    {/* Location */}
                    <td className="py-3 px-4 text-slate-500">
                      {isEditing ? (
                        <input
                          id={`input-edit-location-${cam.id}`}
                          type="text"
                          value={editLocation}
                          onChange={(e) => setEditLocation(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded px-2 py-1 w-full text-xs"
                        />
                      ) : (
                        cam.location
                      )}
                    </td>

                    {/* Stream URL */}
                    <td className="py-3 px-4 text-slate-400 font-mono text-[10px]">
                      {isEditing ? (
                        <input
                          id={`input-edit-stream-${cam.id}`}
                          type="text"
                          value={editStream}
                          onChange={(e) => setEditStream(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded px-2 py-1 w-full text-xs text-[10px] font-mono"
                        />
                      ) : (
                        cam.streamUrl
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4 text-center">
                      <button
                        id={`btn-table-status-${cam.id}`}
                        onClick={() => {
                          setCameras(prev => prev.map(c => c.id === cam.id ? { ...c, status: c.status === 'online' ? 'offline' : 'online' } : c));
                          triggerNotification(`${cam.name} is now ${cam.status === 'online' ? 'offline' : 'online'}.`);
                        }}
                        className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full ${
                          cam.status === 'online'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {cam.status}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {isEditing ? (
                          <>
                            <button
                              id={`btn-save-edit-${cam.id}`}
                              onClick={() => saveEdit(cam.id)}
                              className="p-1 hover:bg-emerald-50 text-emerald-600 rounded"
                              title="Save Changes"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              id={`btn-cancel-edit-${cam.id}`}
                              onClick={() => setEditingId(null)}
                              className="p-1 hover:bg-slate-100 text-slate-400 rounded"
                              title="Cancel"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              id={`btn-start-edit-${cam.id}`}
                              onClick={() => startEdit(cam)}
                              className="p-1 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded"
                              title="Edit Camera Metadata"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              id={`btn-delete-${cam.id}`}
                              onClick={() => deleteCamera(cam.id)}
                              className="p-1 hover:bg-red-50 text-red-500 hover:text-red-700 rounded"
                              title="Delete Camera feed"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
